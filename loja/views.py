from django.shortcuts import render, get_object_or_404, redirect
from django.views.decorators.http import require_POST
from .models import Produto


def index(request):
    produtos = Produto.objects.all()
    return render(request, "loja/index.html", {"produtos": produtos})


def produto(request, produto_id):
    produto = get_object_or_404(Produto, id=produto_id)
    return render(request, "loja/produto.html", {"produto": produto})


@require_POST  # só aceita envio de formulário (POST)
def adicionar(request, produto_id):
    produto = get_object_or_404(Produto, id=produto_id)  # confirma que existe
    carrinho = request.session.get("carrinho", {})  # carrinho da sessão
    chave = str(produto.id)  # as chaves da sessão precisam ser texto
    carrinho[chave] = carrinho.get(chave, 0) + 1  # soma 1 à quantidade
    request.session["carrinho"] = carrinho  # guarda de volta na sessão
    return redirect("loja:carrinho")  # vai para a página do carrinho


@require_POST
def remover(request, produto_id):
    carrinho = request.session.get("carrinho", {})
    carrinho.pop(str(produto_id), None)  # tira o item (sem erro se não existir)
    request.session["carrinho"] = carrinho
    return redirect("loja:carrinho")


def carrinho(request):
    dados = request.session.get("carrinho", {})  # {id_do_produto: quantidade}
    itens = []  # lista que será enviada ao template
    total = 0  # soma de todos os subtotais

    for produto_id, quantidade in dados.items():
        produto = Produto.objects.filter(id=produto_id).first()
        if produto is None:  # produto apagado do banco: ignora
            continue
        subtotal = produto.preco * quantidade  # preço x quantidade
        total += subtotal
        itens.append({
            "produto": produto,
            "quantidade": quantidade,
            "subtotal": subtotal
        })

    return render(request, "loja/carrinho.html", {"itens": itens, "total": total})


def finalizar(request):
    if request.method == "POST":  # só aceita o envio do formulário
        if not request.session.get("carrinho"):
            return redirect("loja:carrinho")
        
        # Limpa o carrinho após finalizar a compra
        request.session["carrinho"] = {}
        return render(request, "loja/obrigado.html", {
            "nome": request.POST.get("nome", "").strip(),
            "whatsapp": request.POST.get("whatsapp", "").strip(),
        })

    return redirect("loja:carrinho")
