from django.urls import path
from . import views

app_name = "loja"

urlpatterns = [
    path("", views.index, name="index"),
    path("produto/<int:produto_id>/", views.produto, name="produto"),
    path("carrinho/", views.carrinho, name="carrinho"),
    path("adicionar/<int:produto_id>/", views.adicionar, name="adicionar"),
    path("remover/<int:produto_id>/", views.remover, name="remover"),
    path("finalizar/", views.finalizar, name="finalizar"),
]