from django.db import models

class Category(models.Model):
    category = models.CharField(max_length=100)
    created_at = models.DateField(auto_now_add=True)

    def __str__(self):
        return f"{self.category}"
 
class AddPurchase(models.Model): 
    medicineName = models.CharField(max_length=100)
    category = models.ForeignKey('purchase.Category', on_delete=models.CASCADE, related_name='purchases')
    # category = models.CharField(max_length=100)
    supplier = models.ForeignKey('supplier.Supplier',on_delete=models.CASCADE,related_name='purchases')
    costPrice = models.IntegerField(blank=False)
    quantity = models.IntegerField(blank=False)
    expiryDate = models.DateField()
    medicineImage = models.ImageField(upload_to="images/",null=True,blank=True)
    created_at = models.DateField(auto_now_add=True)


    def __str__(self):
        return f"{self.medicineName}"