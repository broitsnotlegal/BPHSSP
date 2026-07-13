from rest_framework import serializers
from .models import StudyPlan
from django.contrib.auth import get_user_model

User = get_user_model() # 커스텀 User 모델 가져오기
class StudyPlanSerializer(serializers.ModelSerializer):
    class Meta:
        model = StudyPlan
        fields = '__all__' # 모든 필드를 JSON으로 변환
        read_only_fields = ['user', 'created_at'] # user와 created_at은 읽기 전용

class RegisterSerializer(serializers.ModelSerializer):  
    class Meta:  
        model = User  
        fields = ['student_id', 'password']  # 필요한 필드만 포함
        extra_kwargs = {'password': {'write_only': True}}  # 패스워드는 쓰기 전용으로 설정

    def create(self, validated_data):
        user = User.objects.create_user(
            **validated_data
        )
        return user