from django.urls import path
from .views import SaleListCreateAPIView

urlpatterns = [
    path('sales/',SaleListCreateAPIView.as_view(),name='sale-list'),
]