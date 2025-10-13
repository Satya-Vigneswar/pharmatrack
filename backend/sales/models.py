from django.db import models

# Create your models here.

class AddSale(models.Model):
    product = models.ForeignKey('product.AddProduct', on_delete=models.CASCADE, related_name='products')
    quantity = models.IntegerField(blank=False)
    TotalPrice = models.IntegerField(blank=False , null=True)
    created_at = models.DateField(auto_now_add=True)

    def save(self, *args, **kwargs):
        # Get the related purchase object
        purchase = self.product.product  # product is AddProduct, product.product is AddPurchase
        # Subtract the sale quantity from purchase quantity
        purchase.quantity -= self.quantity
        purchase.save()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.product}"