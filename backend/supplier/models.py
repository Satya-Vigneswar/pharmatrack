from django.db import models

# Create your models here.

class Supplier(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(max_length=100)
    phone = models.IntegerField(max_length=10)
    company = models.CharField(max_length=100)
    address = models.CharField(max_length=200)
    product = models.CharField(max_length=100)
    comment = models.TextField()

    def __str__(self):
        return f"{self.name}"

