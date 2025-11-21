import { TemplateDefinition } from './types';

export const pythonTemplates: Record<string, TemplateDefinition> = {
  python: {
    name: 'Python',
    description: 'Python programming language',
    category: 'Python',
    content: {
      setup: [
        'Package management: pip, poetry, or uv',
        'Use virtual environments for dependency management: `python -m venv venv`',
        'Activate virtual environment: `source venv/bin/activate` (Unix) or `venv\\Scripts\\activate` (Windows)',
        'Install dependencies: `pip install -r requirements.txt`',
        'With poetry: `poetry install`',
        'With uv: `uv pip install -r requirements.txt`'
      ],
      codeStyle: [
        'Follow PEP 8 style guide',
        'Use type hints for function signatures',
        'Write docstrings for all public functions and classes',
        'Format code with: `black .`',
        'Run linting: `flake8` or `pylint`'
      ]
    }
  },

  django: {
    name: 'Django',
    description: 'Django Python web framework',
    category: 'Python',
    content: {
      setup: [
        'Install dependencies: `pip install -r requirements.txt`',
        'Run migrations: `python manage.py migrate`',
        'Create superuser: `python manage.py createsuperuser`',
        'Run server: `python manage.py runserver`'
      ],
      codeStyle: [
        'Follow Django coding style',
        'Use Django ORM for database operations',
        'Keep views thin, use services for business logic'
      ],
      testing: [
        'Run tests: `python manage.py test`',
        'Write tests for views, models, and forms'
      ]
    }
  },

  flask: {
    name: 'Flask',
    description: 'Flask Python micro-framework',
    category: 'Python',
    content: {
      setup: [
        'Install dependencies: `pip install -r requirements.txt`',
        'Run: `flask run` or `python app.py`'
      ],
      codeStyle: [
        'Use blueprints to organize routes',
        'Store configuration in environment variables',
        'Use Flask extensions for common functionality',
        'Implement proper error handling'
      ],
      testing: [
        'Write tests using pytest',
        'Run tests: `pytest`'
      ]
    }
  },

  fastapi: {
    name: 'FastAPI',
    description: 'FastAPI Python web framework',
    category: 'Python',
    content: {
      setup: [
        'Install dependencies: `pip install -r requirements.txt`',
        'Run dev server: `uvicorn main:app --reload`',
        'Alternative: `fastapi dev main.py`'
      ],
      codeStyle: [
        'Use Pydantic models for request/response validation',
        'Leverage type hints for automatic API documentation',
        'Use dependency injection for shared logic',
        'Implement async endpoints with async/await when doing I/O',
        'Store configuration in environment variables'
      ],
      testing: [
        'Write tests using pytest with TestClient',
        'Run tests: `pytest`',
        'Use httpx for async tests'
      ],
      custom: [{
        title: 'FastAPI Features',
        items: [
          'Auto-generated OpenAPI docs at /docs',
          'Alternative docs at /redoc',
          'Built-in validation with Pydantic',
          'Async support for high performance'
        ]
      }]
    }
  },

  pytest: {
    name: 'Pytest',
    description: 'Pytest testing framework',
    category: 'Python',
    content: {
      testing: [
        'Test files: `test_*.py` or `*_test.py`',
        'Run tests: `pytest`',
        'Run with coverage: `pytest --cov`',
        'Use fixtures for setup/teardown',
        'Mark tests with decorators (@pytest.mark)',
        'Generate reports: `pytest --html=report.html`'
      ]
    }
  },
};
