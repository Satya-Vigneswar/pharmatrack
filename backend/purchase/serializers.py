from rest_framework import serializers
from .models import Category , AddPurchase

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ('id','category','created_at')

class PurchaseSerializer(serializers.ModelSerializer):
    supplier_name = serializers.CharField(source='supplier.name', read_only=True)
    class Meta:
        model = AddPurchase
        fields = ('id','medicineName','category','supplier','costPrice','quantity','expiryDate','medicineImage')