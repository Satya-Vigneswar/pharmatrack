from django.urls import path
from .views import ProductListCreateAPIView , ProductDestroyAPIView

urlpatterns = [
    path('product/',ProductListCreateAPIView.as_view(),name='product-list'),
    path('product/<int:pk>/',ProductDestroyAPIView.as_view(),name='product-delete'),
]