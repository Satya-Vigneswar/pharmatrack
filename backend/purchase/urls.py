from django.urls import path
from .views import CategoryListCreateAPIView ,CategoryDetailAPIView, PurchaseListCreateAPIView,PurchaseDetailAPIView,purchase_list,ExpiredMedicinesCountAPIView

urlpatterns = [
    path('category/',CategoryListCreateAPIView.as_view(), name='category-list'),
    path('category/<int:pk>/', CategoryDetailAPIView.as_view(), name='category-detail'),  # <-- add this
    path('purchase/',PurchaseListCreateAPIView.as_view(),name='purchase-list'),
    path('purchase/purchase-list/',purchase_list,name="purchases-list"),
    path('purchase/expired/',ExpiredMedicinesCountAPIView.as_view(),name='expired-list'),
    path('purchase/<int:pk>/',PurchaseDetailAPIView.as_view(),name='purchase-detail'),
]