# Cada classe deste arquivo vira uma tabela no banco de dados.
from django.db import models

class Produto(models.Model):
    nome = models.CharField(max_length=100)
    descricao = models.TextField()
    preco = models.DecimalField(max_digits=8, decimal_places=2)
    imagem = models.CharField(
        max_length=200,
        help_text="Ex.: loja/img/produto1.jpg"
    )

    def __str__(self):
        return self.nome  # como o produto aparece escrito no admin