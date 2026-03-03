import requests
import sys
from datetime import datetime
import json

class AppfaceAPITester:
    def __init__(self, base_url="https://appface-preview.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.results = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}" if endpoint else self.api_url
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            
            success = response.status_code == expected_status
            
            result = {
                "test_name": name,
                "method": method,
                "url": url,
                "expected_status": expected_status,
                "actual_status": response.status_code,
                "success": success,
                "data": data,
                "response": None
            }
            
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    result["response"] = response.json()
                    print(f"   Response: {json.dumps(result['response'], indent=2)}")
                except:
                    result["response"] = response.text[:200]
                    print(f"   Response: {response.text[:200]}")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_response = response.json()
                    result["response"] = error_response
                    print(f"   Error: {json.dumps(error_response, indent=2)}")
                except:
                    result["response"] = response.text[:200]
                    print(f"   Error: {response.text[:200]}")

            self.results.append(result)
            return success, result["response"]

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            result = {
                "test_name": name,
                "method": method,
                "url": url,
                "expected_status": expected_status,
                "actual_status": "ERROR",
                "success": False,
                "error": str(e)
            }
            self.results.append(result)
            return False, {}

    def test_api_root(self):
        """Test API root endpoint"""
        return self.run_test(
            "API Root",
            "GET",
            "",
            200
        )

    def test_contact_submission(self):
        """Test contact form submission"""
        test_data = {
            "name": "Test User",
            "email": "test@example.com",
            "company": "Test Company",
            "message": "This is a test message from backend testing."
        }
        
        return self.run_test(
            "Contact Form Submission",
            "POST",
            "contact",
            201,
            data=test_data
        )

    def test_contact_retrieval(self):
        """Test contact retrieval"""
        return self.run_test(
            "Contact Retrieval",
            "GET",
            "contact",
            200
        )

    def test_status_creation(self):
        """Test status check creation"""
        test_data = {
            "client_name": "Backend Test Client"
        }
        
        return self.run_test(
            "Status Check Creation",
            "POST",
            "status",
            201,
            data=test_data
        )

    def test_status_retrieval(self):
        """Test status checks retrieval"""
        return self.run_test(
            "Status Check Retrieval",
            "GET",
            "status",
            200
        )

    def test_invalid_contact_submission(self):
        """Test contact form with invalid data"""
        test_data = {
            "name": "Test User",
            "email": "invalid-email",  # Invalid email format
            "message": "This should fail"
        }
        
        return self.run_test(
            "Invalid Contact Submission",
            "POST",
            "contact",
            422,  # Validation error
            data=test_data
        )

    def test_missing_required_fields(self):
        """Test contact form with missing required fields"""
        test_data = {
            "name": "Test User"
            # Missing email and message
        }
        
        return self.run_test(
            "Missing Required Fields",
            "POST",
            "contact",
            422,  # Validation error
            data=test_data
        )

def main():
    print("🚀 Starting Appface Technologies API Tests")
    print("=" * 50)
    
    # Setup
    tester = AppfaceAPITester()
    
    # Run all tests
    tests = [
        tester.test_api_root,
        tester.test_contact_submission,
        tester.test_contact_retrieval,
        tester.test_status_creation,
        tester.test_status_retrieval,
        tester.test_invalid_contact_submission,
        tester.test_missing_required_fields
    ]
    
    for test in tests:
        try:
            test()
        except Exception as e:
            print(f"❌ Test failed with exception: {str(e)}")

    # Print final results
    print("\n" + "=" * 50)
    print(f"📊 FINAL RESULTS")
    print(f"Tests passed: {tester.tests_passed}/{tester.tests_run}")
    print(f"Success rate: {(tester.tests_passed/tester.tests_run)*100:.1f}%")
    
    # Print failed tests
    failed_tests = [r for r in tester.results if not r.get('success', False)]
    if failed_tests:
        print(f"\n❌ FAILED TESTS:")
        for test in failed_tests:
            print(f"   - {test['test_name']}: {test.get('error', 'Status code mismatch')}")
    
    print("=" * 50)
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())