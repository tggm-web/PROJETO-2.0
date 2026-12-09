# Mapa principal de endereços do projeto.
from django.contrib import admin
from django.urls import path, include  # include "puxa" rotas de outro arquivo

urlpatterns = [
    path("admin/", admin.site.urls),  # /admin -> painel de administração
    path("", include("loja.urls")),   # todo o resto -> rotas do app loja
]
