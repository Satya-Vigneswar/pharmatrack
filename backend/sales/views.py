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

from rest_framework.response import Response
from rest_framework.decorators import api_view
from .models import AddSale
from .serializers import SaleSerializer


@api_view(['GET'])
def sales_list(request):
    from_date = request.query_params.get('from_date')
    to_date = request.query_params.get('to_date')

    sales = AddSale.objects.all()
    if from_date and to_date:
        # model uses `created_at` field (DateField), not `created_date` — use correct field name
        sales = sales.filter(created_at__range=[from_date, to_date])

    serializer = SaleSerializer(sales, many=True)
    return Response(serializer.data)

from rest_framework.views import APIView
from django.utils import timezone

# class TodaySalesAPIView(APIView):
#     def get(self,request):
#         today = timezone.now().date()
#         sales = AddSale.objects.filter(created_at = today)
#         serializer = SaleSerializer(sales, many=True)
#         return Response(serializer.data)
    
from django.db.models import Sum
from django.utils import timezone
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import AddSale

class TodaySalesAPIView(APIView):
    def get(self, request):
        today = timezone.now().date()
        total_sales = AddSale.objects.filter(created_at=today).aggregate(
            total=Sum('TotalPrice')
        )['total'] or 0
        return Response({'total_sales': total_sales})

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.db.models import Sum
from datetime import date, timedelta
from .models import AddSale
from .serializers import SalesSummarySerializer

class SalesLast30DaysView(APIView):
    def get(self, request):
        today = date.today()
        start_date = today - timedelta(days=30)

        # Aggregate total sales per day
        sales_data = (
            AddSale.objects
            .filter(created_at__range=[start_date, today])
            .values('created_at')
            .annotate(total_sales=Sum('TotalPrice'))
            .order_by('created_at')
        )

        serializer = SalesSummarySerializer(sales_data, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

