from django.db import models

class Category(models.Model):
    category = models.CharField(max_length=100)
    created_at = models.DateField(auto_now_add=True)

    def __str__(self):
        return f"{self.category}"
