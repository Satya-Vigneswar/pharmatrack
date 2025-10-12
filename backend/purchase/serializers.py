from rest_framework import serializers
from .models import Category , AddPurchase

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ('id','category','created_at')

class PurchaseSerializer(serializers.ModelSerializer):
    supplier_name = serializers.CharField(source='supplier.name', read_only=True)
    category_name = serializers.CharField(source='category.category', read_only=True)  # 👈 change here
    class Meta:
        model = AddPurchase
        fields = (
            'id',
            'medicineName',
            'category',         # 👈 keep the id for saving
            'supplier',         # 👈 keep the id for saving
            'supplier_name',    # 👈 for displaying name
            'category_name',    # 👈 for displaying name
            'costPrice',
            'quantity',
            'expiryDate', 
            'medicineImage'
        )