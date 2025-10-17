from django.shortcuts import render
from rest_framework import generics
from rest_framework.permissions import AllowAny
from .models import AddSale
from .serializers import SaleSerializer
# Create your views here.

class SaleListCreateAPIView(generics.ListCreateAPIView):
    queryset = AddSale.objects.all().order_by('-id')
    serializer_class = SaleSerializer
    permission_classes = [AllowAny]

class SaleDetailAPIView(generics.DestroyAPIView):
    queryset = AddSale.objects.all()
    serializer_class = SaleSerializer