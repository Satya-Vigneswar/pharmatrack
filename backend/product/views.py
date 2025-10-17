from django.shortcuts import render
from rest_framework import generics
from rest_framework.permissions import AllowAny
from .models import AddProduct
from .serializers import ProductSerializer
# Create your views here.

class ProductListCreateAPIView(generics.ListCreateAPIView):
    queryset = AddProduct.objects.all().order_by('-id')
    serializer_class = ProductSerializer
    permission_classes = [AllowAny]

class ProductDestroyAPIView(generics.DestroyAPIView):
    queryset = AddProduct.objects.all()
    serializer_class = ProductSerializer
 