import mysql.connector

# 1. DB 연결 설정 (아까 설정한 비밀번호를 여기에 넣으세요!)
try:
    db = mysql.connector.connect(
        host="localhost",
        user="root",
        password="Tjwns0916!!@!!!@",
        database="planner_db"
    )
    
    if db.is_connected():
        print("✅ MySQL 데이터베이스에 성공적으로 연결되었습니다!")
        
        # 2. 연결 확인용으로 테이블 정보 가져와보기
        cursor = db.cursor()
        cursor.execute("DESC study_plans")
        for row in cursor.fetchall():
            print(row)
            
except Exception as e:
    print(f"❌ 연결 실패: {e}")

import json

# AI에게 줄 지침 (Prompt)
PROMPT = """
사용자의 공부 목표를 분석해서 JSON 리스트 형식으로 반환해줘.
반드시 아래 키를 포함해야 해:
- day: 요일 (mon, tue, wed...)
- start: 시작시간 (HH:MM)
- end: 종료시간 (HH:MM)
- task: 공부 내용
"""

# 예시 데이터 (나중에 실제 AI API로 바꿀 부분입니다)
# 지금은 테스트를 위해 AI가 줬다고 가정하는 '가짜 데이터'를 만들어 봅시다.
ai_response = [
    {"day": "sat", "start": "19:00", "end": "20:30", "task": "수학 기출 30문제 풀이"},
    {"day": "sat", "start": "20:30", "end": "21:30", "task": "영어 필수 단어 50개 암기"}
]

def save_plans(plans):
    cursor = db.cursor()
    sql = """
    INSERT INTO study_plans (user_id, day_of_week, start_time, end_time, task_content)
    VALUES (%s, %s, %s, %s, %s)
    """
    
    for plan in plans:
        # (user_id, day, start, end, task) 순서로 데이터 매칭
        val = (1, plan['day'], plan['start'], plan['end'], plan['task'])
        cursor.execute(sql, val)
    
    db.commit() # 실제로 DB에 저장 확정!
    print(f"✅ {cursor.rowcount}개의 계획이 DB에 저장되었습니다.")

# 실행해보기
save_plans(ai_response)

def show_all_plans():
    cursor = db.cursor()
    cursor.execute("SELECT * FROM study_plans")
    result = cursor.fetchall()
    
    print("\n--- [현재 저장된 공부 계획] ---")
    for row in result:
        print(f"[{row[3]}] {row[4]} ~ {row[5]}: {row[6]}")

show_all_plans()