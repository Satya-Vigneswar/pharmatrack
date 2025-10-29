from django.urls import path
from .views import SaleListCreateAPIView,SaleDetailAPIView, sales_list,TodaySalesAPIView,SalesLast30DaysView

urlpatterns = [
    path('sales/',SaleListCreateAPIView.as_view(),name='sale-list'),
    path('sales/<int:pk>/',SaleDetailAPIView.as_view(),name='sale-detail'),
    path('sales/sales-list/',sales_list,name='sales-list'),
    path('sales/today-sales/',TodaySalesAPIView.as_view(),name='today-sales'),
    path('last30days/', SalesLast30DaysView.as_view(), name='sales-last30days'),
]