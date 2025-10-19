# users/urls.py
from django.urls import path
from .views import  AdminRegisterView, LoginView, hello_world, MeView, SalesPersonRegisterView, upload_profile_picture,get_my_profile #UserRegisterView
from .views import CustomTokenObtainPairView, ListUsers
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path('helloworld/',hello_world,name='helloworld'),
    # path('register/user/', UserRegisterView.as_view(), name='user-register'),
    path('register/admin/', AdminRegisterView.as_view(), name='admin-register'),
    path('register/displayUsers/',ListUsers.as_view(),name='users-list'),
    path('register/salesperson/',SalesPersonRegisterView.as_view(),name='salesPerson-register'),
    path('register/upload-profile-pic/', upload_profile_picture, name='upload-profile-pic'),
    path('my-profile/', get_my_profile, name='my-profile'),
    path('login/', LoginView.as_view(), name='login'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('me/', MeView.as_view(), name='me'),
] 

