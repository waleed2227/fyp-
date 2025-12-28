# Test: Verify Excel Database Integration

## Before Upload
1. Open `Projects Samples (1).xlsx`
2. Note the number of rows (projects)
3. Note the last project title

## Upload a Unique PDF
1. Go to http://localhost:3000
2. Upload a PDF with unique content
3. Wait for success message
4. Note: "Uniqueness verified: X% similarity (below 80% threshold)"

## After Upload - Check Excel
1. Open `Projects Samples (1).xlsx` again
2. You should see:
   - ✅ One more row (new project added)
   - ✅ New project at the bottom
   - ✅ Title matches your PDF filename
   - ✅ Summary is filled
   - ✅ Keywords populated
   - ✅ pdf_path and summary_path columns

## Upload Same PDF Again
1. Upload the exact same PDF
2. You should see:
   - ⚠️ "Duplicate Project Detected!"
   - Shows ~100% similarity
   - PDF is NOT added to Excel
3. Check Excel again:
   - ✅ No new row added
   - ✅ Same number of projects as before

## This Proves:
- ✅ Unique PDFs ARE saved to Excel
- ✅ Excel database IS used for checking
- ✅ Duplicates are NOT saved to Excel
- ✅ System works as intended!

---

## Current Excel File Location:
`c:\Users\Waleed Awan\OneDrive\Desktop\FYP\relevancy.py\Projects Samples (1).xlsx`

or

`c:\Users\Waleed Awan\OneDrive\Desktop\FYP\relevancy.py\relevancy\Projects Samples (1).xlsx`

(The system checks both locations)
