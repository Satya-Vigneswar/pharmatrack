from django.contrib.auth import get_user_model
from rest_framework import serializers

User = get_user_model()

class AdminRegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    confirm_password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ('id','username', 'email', 'password', 'confirm_password')

    def validate(self, attrs):
        if attrs.get('password') != attrs.get('confirm_password'):
            raise serializers.ValidationError({"password": "Password fields didn't match."})
        return attrs

    def create(self, validated_data):
        validated_data.pop('confirm_password', None)
        password = validated_data.pop('password')
        user = User(**validated_data)
        user.set_password(password)
        user.is_staff = True        # Admin flag (can access Django admin)
        user.is_superuser = True    # Superuser flag (full permissions)
        user.save()
        return user

class SalesPersonSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    confirm_password = serializers.CharField(write_only=True)
    
    class Meta:
        model = User
        fields = ('id','username','email','password','confirm_password')

    def validate(self, attrs):
        if attrs.get('password') != attrs.get('confirm_password'):
            raise serializers.ValidationError({"password":"Password fields didn't match."})
        return attrs
    
    def create(self, validated_data):
        validated_data.pop('confirm_password',None)
        password = validated_data.pop('password')
        user = User(**validated_data)
        user.set_password(password)
        user.is_staff = True
        user.is_superuser = False
        user.save()
        return user

# serializers.py
from rest_framework import serializers
from .models import Profile

# serializers.py
from rest_framework import serializers
from .models import Profile

class ProfileSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = Profile
        fields = ['profile_picture', 'username']

class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    login_type = serializers.ChoiceField(choices=['user', 'admin'])  # NEW

    def validate(self, attrs):
        email = attrs.get('email')
        password = attrs.get('password')
        login_type = attrs.get('login_type')

        if not (email and password):
            raise serializers.ValidationError("Must include 'email' and 'password'.")

        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            raise serializers.ValidationError("Invalid email or password.")

        if not user.check_password(password):
            raise serializers.ValidationError("Invalid email or password.")

        if not user.is_active:
            raise serializers.ValidationError("User account is disabled.")

        # ✅ Restrict access based on login type
        # if login_type == 'admin' and not user.is_staff:
        #     raise serializers.ValidationError("You are not allowed to login as admin.")
        # if login_type == 'user' and user.is_staff:
        #     raise serializers.ValidationError("Admins cannot login through user portal.")

        if login_type == 'admin':
            if not user.is_superuser:
                raise serializers.ValidationError("You are not allowed to login as admin.")

        elif login_type == 'user':
            if user.is_staff:
                raise serializers.ValidationError("Staff cannot login through user portal.")

        elif login_type == 'salesperson':
            if not user.is_staff or user.is_superuser:
                raise serializers.ValidationError("Only sales staff can login through salesperson portal.")

        else:
            raise serializers.ValidationError("Invalid login type.")


        attrs['user'] = user
        return attrs
    
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        # You can add custom claims here if you want
        token['username'] = user.username
        return token

    def validate(self, attrs):
        data = super().validate(attrs)
        # Add extra fields to response body
        data['user'] = {
            'id': self.user.id,
            'username': self.user.username,
            'email': self.user.email,
        }
        return data

