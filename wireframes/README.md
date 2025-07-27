# Wireframe Documentation

This folder contains ASCII-art wireframes for all pages in the Governance Panel application. These wireframes are designed to facilitate clear communication between developers and Claude Code CLI by providing unique identifiers for every UI component.

## Purpose

The wireframe documentation system serves to:
- Eliminate ambiguity when referencing UI components
- Provide a visual blueprint for page layouts
- Enable precise component targeting in development conversations
- Maintain consistency across the application

## Component Naming Convention

All components follow the format: `SECTION-TYPE-NUMBER`

- **SECTION**: The major page section (e.g., HEADER, HERO, FOOTER)
- **TYPE**: The component type (e.g., BTN, CARD, LINK, NAV)
- **NUMBER**: Sequential number for multiple instances

### Examples:
- `HEADER-NAV-1` - First navigation element in the header
- `MAIN-CARD-2` - Second card in the main content area
- `FOOTER-LINK-3` - Third link in the footer

## Available Wireframes

- [`homepage.md`](./homepage.md) - Main landing/dashboard page

## How to Use

When communicating with Claude Code CLI, reference components by their unique identifier:

```
"Change the text in HERO-TITLE-1"
"Update STATS-CARD-3 to show monthly revenue"
"Add a dropdown to HEADER-ACTIONS-1"
```

## Creating New Wireframes

When adding new page wireframes:
1. Use the template structure from existing wireframes
2. Follow the component naming convention
3. Include a complete component reference table
4. Add usage examples specific to the page
5. Update this README with the new wireframe link

## Best Practices

1. **Consistency**: Use the same identifier for similar components across pages
2. **Clarity**: Make component boundaries clear in the ASCII art
3. **Completeness**: Include all interactive and static elements
4. **Documentation**: Always provide a reference table with descriptions
5. **Examples**: Include realistic usage examples for common tasks