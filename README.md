# Base64 CLI

Base64 encode/decode tool.

## Setup

```bash
npm install
```

## Usage

```bash
# Encode text
b64 encode "hello world"

# Encode file
b64 encode -f image.png

# Decode
b64 decode "aGVsbG8="

# URL-safe encode
b64 url "hello world"
```

## License

MIT
