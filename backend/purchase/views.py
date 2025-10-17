from django.shortcuts import render
from rest_framework import generics
from rest_framework.permissions import AllowAny
from .models import Category,AddPurchase
from .serializers import CategorySerializer,PurchaseSerializer
# Create your views here.

class CategoryListCreateAPIView(generics.ListCreateAPIView):
    queryset = Category.objects.all().order_by('-id')
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]

class CategoryDetailAPIView(generics.RetrieveDestroyAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer

class PurchaseListCreateAPIView(generics.ListCreateAPIView):
    queryset = AddPurchase.objects.all().order_by('-id')    
    serializer_class = PurchaseSerializer
    permission_classes = [AllowAny]

class PurchaseDetailAPIView(generics.DestroyAPIView):
    queryset = AddPurchase.objects.all()
    serializer_class = PurchaseSerializer