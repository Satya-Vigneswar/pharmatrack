# users/urls.py
from django.urls import path
from .views import  AdminRegisterView, LoginView, hello_world, MeView #UserRegisterView
from .views import CustomTokenObtainPairView
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path('helloworld/',hello_world,name='helloworld'),
    # path('register/user/', UserRegisterView.as_view(), name='user-register'),
    path('register/admin/', AdminRegisterView.as_view(), name='admin-register'),
    path('login/', LoginView.as_view(), name='login'),
    path('me/', MeView.as_view(), name='me'),
]

