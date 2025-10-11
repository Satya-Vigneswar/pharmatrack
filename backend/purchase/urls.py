from django.urls import path
from .views import CategoryListCreateAPIView ,CategoryDetailAPIView,PurchaseListCreateAPIView

urlpatterns = [
    path('category/',CategoryListCreateAPIView.as_view(), name='category-list'),
    path('category/<int:pk>/', CategoryDetailAPIView.as_view(), name='category-detail'),  # <-- add this
    path('purchase/',PurchaseListCreateAPIView.as_view(),name='purchase-list'),
]