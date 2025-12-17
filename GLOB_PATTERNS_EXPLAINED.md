# Glob Patterns in Next.js Image Configuration

## How `remotePatterns` Works

Next.js's `remotePatterns` is a security feature that controls which external domains and paths your application can load images from. By default, Next.js blocks all external images to prevent security vulnerabilities.

### Configuration Structure

```javascript
images: {
  remotePatterns: [
    {
      protocol: 'https',        // Allowed protocol (http or https)
      hostname: 'example.com',  // Domain name (no protocol, no path)
      pathname: '/path/**',     // Path pattern using glob syntax
    },
  ],
}
```

## Glob Pattern Symbols

### `**` (Globstar / Double Asterisk)
- **Matches**: Zero or more directories and files recursively
- **Example**: `/api/character/avatar/**` matches:
  - `/api/character/avatar/1.jpeg`
  - `/api/character/avatar/2.png`
  - `/api/character/avatar/123/456.jpg`
  - `/api/character/avatar/` (empty path)
  - `/api/character/avatar/subfolder/nested/file.png`

**Why use `**`?**
- It's flexible - matches any file at any depth under that path
- Future-proof - works even if the API changes file structure
- Convenient - one pattern covers many variations

### `*` (Single Asterisk)
- **Matches**: Zero or more characters in a single path segment
- **Example**: `/api/character/*` matches:
  - `/api/character/1`
  - `/api/character/avatar`
  - `/api/character/anything-here`
- **Does NOT match**:
  - `/api/character/1/2` (can't cross directory boundaries)

### `?` (Question Mark)
- **Matches**: Exactly one character
- **Example**: `/api/character/?.jpeg` matches:
  - `/api/character/1.jpeg`
  - `/api/character/a.jpeg`
- **Does NOT match**:
  - `/api/character/12.jpeg` (needs exactly one character)

### `[abc]` (Character Class)
- **Matches**: One character from the set
- **Example**: `/api/character/[123].jpeg` matches:
  - `/api/character/1.jpeg`
  - `/api/character/2.jpeg`
  - `/api/character/3.jpeg`
- **Does NOT match**:
  - `/api/character/4.jpeg`

### `[a-z]` (Character Range)
- **Matches**: One character in the range
- **Example**: `/api/character/[0-9].jpeg` matches:
  - `/api/character/0.jpeg` through `/api/character/9.jpeg`

### `{a,b,c}` (Brace Expansion)
- **Matches**: One of the alternatives
- **Example**: `/api/character/{avatar,image}/*` matches:
  - `/api/character/avatar/1.jpeg`
  - `/api/character/image/2.png`

## Common Patterns for Next.js Images

### Match all images from a domain
```javascript
{
  protocol: 'https',
  hostname: 'example.com',
  pathname: '/**',  // Matches everything
}
```

### Match specific file types
```javascript
{
  protocol: 'https',
  hostname: 'example.com',
  pathname: '/images/**/*.{jpg,jpeg,png,webp}',  // Only image files
}
```

### Match specific path structure
```javascript
{
  protocol: 'https',
  hostname: 'cdn.example.com',
  pathname: '/users/*/avatar.*',  // Matches /users/123/avatar.jpg
}
```

## Security Best Practices

1. **Be specific**: Don't use `/**` unless necessary
2. **Use HTTPS**: Always prefer `protocol: 'https'`
3. **Limit domains**: Only add domains you trust
4. **Restrict paths**: Use specific pathname patterns when possible

## Example: Rick and Morty API

The Rick and Morty API serves images at paths like:
- `https://rickandmortyapi.com/api/character/avatar/1.jpeg`
- `https://rickandmortyapi.com/api/character/avatar/2.jpeg`

Our pattern `/api/character/avatar/**` matches all of these because:
- It starts with `/api/character/avatar/`
- The `**` matches any filename after that path
- It's flexible enough to handle different file extensions or nested paths

