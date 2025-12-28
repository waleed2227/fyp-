# Test Auto-Save Logic with Dummy Data
import requests
import json

# Test data - similar traffic project (should be 98% match)
test_pdf_data = {
    "uploads": [{
        "temp_id": "test_12345_0_traffic",
        "filename": "Test_Traffic_System.pdf",
        "title": "Smart Traffic Control System",
        "summary": "An AI-powered traffic management system using IoT sensors and machine learning to optimize traffic flow in real-time. The system analyzes traffic patterns and adjusts signal timing dynamically.",
        "domain": "Smart Cities",
        "technologies": ["IoT", "Machine Learning", "Python", "TensorFlow", "Real-time Processing"],
        "keywords": ["traffic", "IoT", "machine learning", "smart cities"]
    }]
}

print("🧪 Testing Auto-Save Logic...")
print("=" * 60)

# Send request to batch endpoint
response = requests.post(
    'http://localhost:5000/api/batch_check_relevancy',
    json=test_pdf_data
)

print(f"\n📊 Response Status: {response.status_code}")

if response.status_code == 200:
    result = response.json()
    print(f"\n✅ Results:")
    print(json.dumps(result, indent=2))
    
    # Check if project was saved
    for r in result.get("results", []):
        max_sim = r.get("max_similarity", 0)
        is_unique = r.get("is_unique", False)
        
        print(f"\n" + "=" * 60)
        print(f"📄 File: {r.get('filename')}")
        print(f"🔍 Max Similarity: {max_sim}%")
        print(f"✨ Is Unique: {is_unique}")
        
        if max_sim >= 60:
            if is_unique:
                print(f"❌ BUG: Project with {max_sim}% marked as UNIQUE (should be duplicate)")
            else:
                print(f"✅ CORRECT: Project with {max_sim}% marked as DUPLICATE")
        else:
            if is_unique:
                print(f"✅ CORRECT: Project with {max_sim}% marked as UNIQUE")
            else:
                print(f"❌ BUG: Project with {max_sim}% marked as DUPLICATE (should be unique)")
        
        # Check if it was saved
        saved_count = result.get("saved_count", 0)
        if saved_count > 0 and max_sim >= 60:
            print(f"❌ BUG: Project was SAVED despite {max_sim}% >= 60% threshold!")
        elif saved_count == 0 and max_sim >= 60:
            print(f"✅ CORRECT: Project was REJECTED (not saved)")
        elif saved_count > 0 and max_sim < 60:
            print(f"✅ CORRECT: Project was SAVED ({max_sim}% < 60%)")
        
else:
    print(f"❌ Error: {response.text}")
