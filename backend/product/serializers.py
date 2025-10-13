from rest_framework import serializers
from .models import AddProduct
from purchase.serializers import PurchaseSerializer

class ProductSerializer(serializers.ModelSerializer):
   product_details = PurchaseSerializer(source='product', read_only=True)
   product_name = serializers.CharField(source='product.medicineName',read_only=True)
   category = serializers.CharField(source='product.category.category',read_only=True)
    
   class Meta:
        model = AddProduct
        fields = ('id','product','product_details','product_name','category','sellingPrice','margin','description')
 