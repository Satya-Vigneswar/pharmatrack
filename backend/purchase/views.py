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

from rest_framework.response import Response
from rest_framework.decorators import api_view
from .models import AddPurchase
from .serializers import PurchaseSerializer


@api_view(['GET'])
def purchase_list(request):
    from_date = request.query_params.get('from_date')
    to_date = request.query_params.get('to_date')

    purchase = AddPurchase.objects.all()
    if from_date and to_date:
        # model uses `created_at` field (DateField), not `created_date` — use correct field name
        purchase = purchase.filter(created_at__range=[from_date, to_date])

    serializer = PurchaseSerializer(purchase, many=True)
    return Response(serializer.data)

from rest_framework.views import APIView
from rest_framework.response import Response
from django.utils import timezone
from .models import AddPurchase

class ExpiredMedicinesCountAPIView(APIView):
    def get(self, request):
        today = timezone.now().date()
        expired_count = AddPurchase.objects.filter(expiryDate__lt=today).count()
        return Response({'expired_medicines_count': expired_count})
