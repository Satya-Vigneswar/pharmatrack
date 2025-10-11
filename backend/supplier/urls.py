from django.urls import path
from .views import SupplierListCreateAPIView
urlpatterns = [
    path('supplier/',SupplierListCreateAPIView.as_view(),name='supplier-list'),
]