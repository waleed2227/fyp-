import requests

try:
    print("Sending request...")
    with open('test.pdf', 'rb') as f:
        files = [('files', ('test.pdf', f, 'application/pdf'))]
        r = requests.post('http://localhost:5000/api/upload_multiple_pdfs', files=files)
        
    print(f"Status Code: {r.status_code}")
    print("Response Body:")
    print(r.text)

except Exception as e:
    print(f"Request failed: {e}")
