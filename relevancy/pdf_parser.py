# pdf_parser.py - Enhanced PDF Parser for Structured and Unstructured PDFs
import re
import pdfplumber
import logging

logger = logging.getLogger(__name__)

def parse_structured_pdf(pdf_path):
    """
    Parse a structured PDF with clear sections (Title, Technologies, Summary, Scope, etc.)
    Returns dict with extracted fields or None if not structured.
    """
    try:
        with pdfplumber.open(pdf_path) as pdf:
            text = ""
            for page in pdf.pages:
                page_text = page.extract_text()
                if page_text:
                    text += page_text + "\n"
        
        # Check if PDF has structured format
        structured_data = {}
        
        # Pattern 1: "Title: ..." or "Project Title: ..."
        title_match = re.search(r'(?:Project\s+)?Title\s*[:\-]\s*(.+?)(?:\n|$)', text, re.IGNORECASE)
        if title_match:
            structured_data['title'] = title_match.group(1).strip()
        
        # Pattern 2: "Technologies: ..." or "Tech Stack: ..."
        tech_match = re.search(r'(?:Technologies?|Tech(?:\s+Stack)?)\s*[:\-]\s*(.+?)(?:\n{2,}|\n(?=[A-Z]))', text, re.IGNORECASE | re.DOTALL)
        if tech_match:
            tech_text = tech_match.group(1).strip()
            # Parse comma-separated or newline-separated
            technologies = [t.strip() for t in re.split(r'[,\n•\-]', tech_text) if t.strip()]
            structured_data['technologies'] = ', '.join(technologies)
        
        # Pattern 3: "Summary: ..." or "Project Summary: ..." or "Description: ..."
        summary_match = re.search(r'(?:Project\s+)?(?:Summary|Description)\s*[:\-]\s*(.+?)(?:\n{2,}|\n(?=[A-Z][a-z]+\s*:))', text, re.IGNORECASE | re.DOTALL)
        if summary_match:
            structured_data['summary'] = summary_match.group(1).strip()
        
        # Pattern 4: "Scope: ..." or "Application Scope: ..." or "Domain: ..."
        scope_match = re.search(r'(?:Application\s+)?(?:Scope|Domain|Category)\s*[:\-]\s*(.+?)(?:\n|$)', text, re.IGNORECASE)
        if scope_match:
            structured_data['scope'] = scope_match.group(1).strip()
        
        # Check if we found at least title and summary (minimum for structured)
        if 'title' in structured_data and 'summary' in structured_data:
            logger.info(f"✅ Detected structured PDF format")
            return {
                'is_structured': True,
                'project_title': structured_data.get('title', ''),
                'technologies': structured_data.get('technologies', ''),
                'project_summary': structured_data.get('summary', ''),
                'application_scope': structured_data.get('scope', 'Unclassified'),
                'raw_text': text
            }
        else:
            logger.info(f"⚠️ PDF not in structured format, will use NLP extraction")
            return {
                'is_structured': False,
                'raw_text': text
            }
            
    except Exception as e:
        logger.error(f"Error parsing PDF: {str(e)}")
        return {
            'is_structured': False,
            'raw_text': ''
        }


def extract_text_from_pdf_enhanced(file_path):
    """
    Enhanced PDF extraction that detects structured vs unstructured format
    """
    import pdfplumber
    from concurrent.futures import ThreadPoolExecutor
    import time
    
    try:
        start_time = time.time()
        
        # First, try structured parsing
        structured_result = parse_structured_pdf(file_path)
        
        if structured_result['is_structured']:
            return structured_result
        
        # Otherwise, fall back to original extraction
        with pdfplumber.open(file_path) as pdf:
            total_pages = len(pdf.pages)
            logger.info(f"Extracting text from PDF with {total_pages} pages (unstructured)...")
            
            # For small PDFs, process sequentially
            if total_pages < 10:
                text = ""
                for page in pdf.pages:
                    page_text = page.extract_text()
                    if page_text:
                        text += page_text + "\n"
                
                elapsed = time.time() - start_time
                logger.info(f"Extracted text from {total_pages} pages in {elapsed:.2f}s (sequential)")
                return {
                    'is_structured': False,
                    'raw_text': text
                }
            
            # For larger PDFs, use parallel processing
            def extract_page_text(page_num):
                try:
                    with pdfplumber.open(file_path) as pdf_inner:
                        page = pdf_inner.pages[page_num]
                        return page_num, page.extract_text() or ""
                except Exception as e:
                    logger.error(f"Error extracting page {page_num}: {str(e)}")
                    return page_num, ""
            
            with ThreadPoolExecutor(max_workers=min(4, total_pages)) as executor:
                results = list(executor.map(extract_page_text, range(total_pages)))
            
            # Sort by page number and concatenate
            results.sort(key=lambda x: x[0])
            text = "\n".join([page_text for _, page_text in results])
            
            elapsed = time.time() - start_time
            logger.info(f"Extracted text from {total_pages} pages in {elapsed:.2f}s (parallel)")
            
            return {
                'is_structured': False,
                'raw_text': text
            }
            
    except Exception as e:
        logger.error(f"Error in PDF extraction: {str(e)}")
        return {
            'is_structured': False,
            'raw_text': ''
        }
