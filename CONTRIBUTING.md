# Contributing to PageIndex RAG System

Thank you for your interest in contributing to the PageIndex RAG System! This document provides guidelines and instructions for contributing.

## 🤝 How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- Clear description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Environment details (OS, Python version, Node version)

### Suggesting Features

Feature requests are welcome! Please:
- Check existing issues first to avoid duplicates
- Provide clear use case and benefits
- Include mockups or examples if possible

### Pull Request Process

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/PageIndex.git
   cd PageIndex
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow the code style guidelines below
   - Add tests if applicable
   - Update documentation

4. **Test your changes**
   - Backend: Ensure all endpoints work
   - Frontend: Test UI components
   - Run both systems together

5. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add amazing feature"
   ```
   
   Follow [Conventional Commits](https://www.conventionalcommits.org/):
   - `feat:` New feature
   - `fix:` Bug fix
   - `docs:` Documentation changes
   - `style:` Code style changes (formatting)
   - `refactor:` Code refactoring
   - `test:` Adding tests
   - `chore:` Maintenance tasks

6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Open a Pull Request**
   - Provide clear description
   - Reference related issues
   - Wait for review

## 📝 Code Style Guidelines

### Python (Backend)

- Follow [PEP 8](https://pep8.org/)
- Use type hints where possible
- Keep functions focused and small
- Add docstrings to classes and functions
- Use async/await for I/O operations

**Example:**
```python
async def upload_document(self, file: UploadFile) -> Dict:
    """
    Upload a PDF document to both PageIndex and Traditional RAG.
    
    Args:
        file: The uploaded PDF file
        
    Returns:
        Dict containing doc_id, filename, status, and message
    """
    if not file.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are supported")
    # ... rest of implementation
```

### JavaScript/React (Frontend)

- Use functional components with hooks
- Follow ESLint rules
- Use meaningful variable names
- Keep components small and reusable
- Add PropTypes or TypeScript types

**Example:**
```jsx
export const DocumentUpload = ({ 
  uploadFile, 
  uploading, 
  handleFileChange, 
  handleUpload 
}) => {
  // Component implementation
}
```

### File Organization

**Backend:**
- Place new features in `features/` directory
- Core utilities in `core/services/` or `core/utils/`
- Schemas in `core/schemas/`
- Follow existing modular structure

**Frontend:**
- Components in `src/components/[ComponentName]/`
- Each component folder should have:
  - `ComponentName.jsx`
  - `ComponentName.css` (if needed)
  - `index.js` (barrel export)
- Hooks in `src/hooks/`
- Services in `src/services/`

## 🧪 Testing

### Backend Testing
```bash
cd Backend
pytest tests/
```

### Frontend Testing
```bash
cd Frontend
npm test
```

## 🔍 Code Review Process

All submissions require review. We use GitHub pull requests for this purpose.

Reviewers will check:
- Code quality and style
- Test coverage
- Documentation updates
- Breaking changes
- Performance implications

## 📚 Documentation

When adding new features:
- Update README.md if needed
- Add inline code comments for complex logic
- Update API documentation
- Add usage examples

## 🐛 Debugging Tips

### Backend
- Use `print()` statements or logging
- Check FastAPI automatic docs at `http://localhost:8000/docs`
- Verify environment variables in `.env`

### Frontend
- Use browser DevTools console
- Check Network tab for API calls
- Use React DevTools extension

## 💡 Development Tips

1. **Keep PRs focused** - One feature/fix per PR
2. **Write clear commit messages** - Explain what and why
3. **Test thoroughly** - Both happy path and edge cases
4. **Ask questions** - Use GitHub Discussions or issues
5. **Be patient** - Reviews may take time

## 📞 Getting Help

- **Issues**: For bugs and feature requests
- **Discussions**: For questions and general discussion
- **Email**: For security concerns

## 🎯 Priority Areas

We especially welcome contributions in:
- Performance optimizations
- Additional RAG comparison metrics
- UI/UX improvements
- Test coverage
- Documentation improvements
- Accessibility enhancements

## ⚖️ Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Assume good intentions

Thank you for contributing to PageIndex RAG System! 🚀
