from rest_framework import serializers
from .models import AddSale
from product.serializers import ProductSerializer

class SaleSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(source='product.product.medicineName', read_only=True)
    product_price = serializers.IntegerField(source='product.sellingPrice', read_only=True)

    class Meta:
        model = AddSale
        fields = ('id', 'product', 'product_name', 'quantity', 'TotalPrice', 'created_at', 'product_price')

class SalesSummarySerializer(serializers.Serializer):
    created_at = serializers.DateField()
    total_sales = serializers.IntegerField()
