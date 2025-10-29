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

class ProfileSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    email = serializers.EmailField(source="user.email",read_only=True)
    role = serializers.SerializerMethodField()
    is_superuser = serializers.SerializerMethodField()
    is_staff = serializers.SerializerMethodField()

    class Meta:
        model = Profile
        fields = ['profile_picture', 'username','email','role','is_superuser','is_staff']

    def get_role(self,obj):
            user = obj.user
            if user.is_superuser:
                return "Super-admin"
            elif user.is_staff:
                return "Sales-person"
            else:
                return "User"
    def get_is_superuser(self,obj):
            user = obj.user
            if user.is_superuser:
                return True
            else:
                return False
    def get_is_staff(self,obj):
            user = obj.user
            if user.is_staff:
                return True
            else:
                return False
        
    def to_representation(self, instance):
        data = super().to_representation(instance)
        if instance.profile_picture:
            data['profile_picture'] = instance.profile_picture.url
        return data

class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def validate(self, attrs):
        email = attrs.get('email')
        password = attrs.get('password')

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

        # ✅ Determine role automatically
        if user.is_superuser:
            role = "admin"
        elif user.is_staff:
            role = "sales"
        else:
            role = "user"

        attrs['user'] = user
        attrs['role'] = role
        return attrs
    
class UsersSerializer(serializers.ModelSerializer):
    role = serializers.SerializerMethodField()
    profile_pic = serializers.SerializerMethodField()
    date_joined = serializers.SerializerMethodField()
    class Meta:
        model = User
        fields = ('id','username','email','date_joined','role','profile_pic')

    def get_role(self,obj):
            if obj.is_superuser:
                return "Super-Admin"
            elif obj.is_staff:
                return "Sales-Person"
            else:
                return "System-User"
        
    def get_profile_pic(self, obj):
        # Access related Profile model (created via signal)
            try:
                request = self.context.get('request')  # to build absolute URL
                profile = obj.profile  # OneToOne relation
                if profile.profile_picture:
                    photo_url = profile.profile_picture.url
                    # Make it absolute (optional)
                    if request is not None:
                        return request.build_absolute_uri(photo_url)
                    return photo_url
            except Profile.DoesNotExist:
                return None
            return None
    
    def get_date_joined(self, obj):
        return obj.date_joined.date()  # shows only YYYY-MM-DD


            
        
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

