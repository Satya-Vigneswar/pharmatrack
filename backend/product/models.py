from django.db import models

# Create your models here.

class AddProduct(models.Model):
    product =  models.ForeignKey('purchase.AddPurchase',on_delete=models.CASCADE,related_name='purchases')
    sellingPrice = models.IntegerField(blank=False)
    margin = models.IntegerField(default=0)
    description = models.TextField()

    def __str__(self): 
        return f"{self.product}"
