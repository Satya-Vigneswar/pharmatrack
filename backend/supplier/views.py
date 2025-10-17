from django.shortcuts import render
from rest_framework import generics
from rest_framework.permissions import AllowAny
from .models import Supplier
from .serializers import SupplierSerializer
# Create your views here.

class SupplierListCreateAPIView(generics.ListCreateAPIView):
    queryset = Supplier.objects.all().order_by('-id')
    serializer_class = SupplierSerializer
    permission_classes = [AllowAny]

class SuppplierDetailAPIView(generics.DestroyAPIView):
    queryset = Supplier.objects.all()
    serializer_class = SupplierSerializer
    
 