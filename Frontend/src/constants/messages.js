export const ERROR_MESSAGES = {
  UPLOAD_FAILED: 'Error uploading file. Please try again.',
  QUOTA_REACHED: '❌ PageIndex API quota limit reached. Please wait or upgrade your API key. You can still use existing documents for comparison.',
  QUOTA_FALLBACK: '⚠️ PageIndex API quota reached. Document uploaded to Traditional RAG only. You can still query using Traditional RAG or use existing PageIndex documents for comparison.',
  INVALID_FILE: 'Please select a PDF file',
  QUERY_FAILED: 'Sorry, there was an error processing your question. Please try again.',
  COMPARISON_FAILED: 'Error running comparison. Please try again.',
}

export const SUCCESS_MESSAGES = {
  UPLOAD_BOTH: '✅ Document uploaded to both PageIndex and Traditional RAG! Processing may take a minute.',
}

export const PLACEHOLDER_TEXT = {
  NORMAL_MODE: 'Ask a question about the document...',
  COMPARISON_MODE: 'Ask a question to compare both methods...',
}
