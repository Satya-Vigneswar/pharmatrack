from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
# Create your views here.
from rest_framework import generics
from rest_framework.permissions import AllowAny
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

from .serializers import  AdminRegisterSerializer, SalesPersonSerializer, LoginSerializer,UsersSerializer #RegisterSerializer,UserSerializer
from django.contrib.auth import get_user_model

#This is api endpoint returns JSON response with that text
@api_view(['GET'])
def hello_world(request):
    return Response({"message":"hi bro!"})

User = get_user_model()

# User registration
# class UserRegisterView(generics.CreateAPIView):
#     queryset = User.objects.all()
#     serializer_class = RegisterSerializer
#     permission_classes = [AllowAny]

# Admin registration
class AdminRegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = AdminRegisterSerializer
    permission_classes = [AllowAny]

class SalesPersonRegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = SalesPersonSerializer
    permission_classes = [AllowAny]

# views.py
from django.contrib.auth.models import User
from .models import Profile

# @api_view(['POST'])
# def upload_profile_picture(request):
#     user = request.user  # assuming user is authenticated
#     Profile = user.Profile
#     Profile.profile_picture = request.FILES['profile_picture']
#     Profile.save()
#     return Response({"message": "Profile picture updated successfully"})

from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.contrib.auth.models import User

@api_view(['POST'])
def upload_profile_picture(request):
    try:
        user_id = request.POST.get('userId')
        if not user_id:
            return Response({"error": "Missing user ID"}, status=400)

        file = request.FILES.get('profilePic')
        if not file:
            return Response({"error": "No file uploaded"}, status=400)

        user = User.objects.get(pk=user_id)
        Profile = user.profile  # assuming you have OneToOne Profile relation
        Profile.profile_picture = file
        Profile.save()

        return Response({"message": "Profile picture updated successfully"}, status=200)
    except User.DoesNotExist:
        return Response({"error": "User not found"}, status=404)
    except Exception as e:
        print("🔥 Upload error:", e)
        import traceback; traceback.print_exc()
        return Response({"error": str(e)}, status=500)



# Login
class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data['user']
        role = serializer.validated_data['role']

        refresh = RefreshToken.for_user(user)

        return Response({
            "refresh": str(refresh),
            "access": str(refresh.access_token),
            "role": role
        }, status=status.HTTP_200_OK)

from rest_framework.permissions import IsAuthenticated

class ListUsers(generics.ListAPIView):
   queryset = User.objects.all().order_by('-id')
   serializer_class = UsersSerializer
   permission_classes = [AllowAny]

   def get_serializer_context(self):
            context = super().get_serializer_context()
            context['request'] = self.request  # 👈 required for full image URL
            return context
    

class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        serializer = AdminRegisterSerializer(request.user)
        return Response(serializer.data)
    
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import CustomTokenObtainPairSerializer

class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer



# views.py
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .serializers import ProfileSerializer

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_my_profile(request):
    try:
        print("User:", request.user)  # Debug log
        profile, created = Profile.objects.get_or_create(user=request.user)
        print("Profile:", profile)  # Debug log
        serializer = ProfileSerializer(profile)
        print("Serialized data:", serializer.data)  # Debug log
        return Response(serializer.data)
    except Exception as e:
        print("Error in get_my_profile:", str(e))  # Print the actual error
        import traceback
        traceback.print_exc()  # Print full traceback
        return Response(
            {"error": "Internal server error", "detail": str(e)},
            status=500
        )

