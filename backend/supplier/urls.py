from django.urls import path
from .views import SupplierListCreateAPIView,SuppplierDetailAPIView
urlpatterns = [
    path('supplier/',SupplierListCreateAPIView.as_view(),name='supplier-list'),
    path('supplier/<int:pk>/',SuppplierDetailAPIView.as_view(),name='supplier-detail'),
]