# Resolution Coverage Guide

This framework supports cross-resolution testing to ensure compatibility across different devices and screen sizes.

## Overview

Tests can run across multiple resolutions using the `RESOLUTION_SET` environment variable.

## Resolution Sets

### 1. **Minimal** (Default)
```powershell
RESOLUTION_SET=minimal
```
- **Resolutions**: 1 (Desktop HD)
- **Use Case**: Quick smoke tests, CI/CD pipelines
- **Duration**: ~20-25s for 4 tests
- **Devices**: Desktop only

| Device | Resolution |
|--------|-----------|
| Desktop HD | 1280x720 |

### 2. **Desktop**
```powershell
RESOLUTION_SET=desktop
```
- **Resolutions**: 4 (Desktop only)
- **Use Case**: Desktop-focused testing
- **Duration**: ~40-50s for 4 tests
- **Devices**: Multiple desktop sizes

| Device | Resolution |
|--------|-----------|
| Desktop 4K | 3840x2160 |
| Desktop Full HD | 1920x1080 |
| Desktop HD | 1280x720 |
| Desktop WXGA | 1366x768 |

### 3. **Critical** (Recommended)
```powershell
RESOLUTION_SET=critical
```
- **Resolutions**: 4 (Key devices across categories)
- **Use Case**: Balanced coverage for most scenarios
- **Duration**: ~35-45s for 4 tests
- **Devices**: Desktop, Tablet, Mobile

| Device | Resolution |
|--------|-----------|
| Desktop Full HD | 1920x1080 |
| Desktop HD | 1280x720 |
| iPad Air (Tablet) | 768x1024 |
| Android Phone | 360x800 |

### 4. **Full** (Comprehensive)
```powershell
RESOLUTION_SET=full
```
- **Resolutions**: 13 (All devices)
- **Use Case**: Complete coverage, nightly builds, release testing
- **Duration**: ~90-120s for 4 tests
- **Devices**: Desktop, Tablet, Mobile

| Category | Devices |
|----------|---------|
| **Desktop** | 4K, Full HD, HD, WXGA, XGA |
| **Tablet** | iPad Pro, iPad Air, Android Tablet |
| **Mobile** | iPhone 14 Pro, iPhone 12, Android Phone, iPhone SE |

## Running Tests with Resolution Sets

### Run with default (Minimal)
```powershell
npm test
```

### Run with specific set
```powershell
# Desktop only
RESOLUTION_SET=desktop npm test

# Critical resolutions
RESOLUTION_SET=critical npm test

# Full coverage
RESOLUTION_SET=full npm test
```

### On Windows PowerShell
```powershell
$env:RESOLUTION_SET='critical'; npm test

$env:RESOLUTION_SET='full'; npm test
```

### On Windows CMD
```cmd
set RESOLUTION_SET=critical && npm test

set RESOLUTION_SET=full && npm test
```

### On Linux/Mac
```bash
RESOLUTION_SET=critical npm test

RESOLUTION_SET=full npm test
```

## Reports

When running multiple resolutions, reports include separate results for each:

### HTML Report
```
- [Chrome - Desktop HD]
- [Chrome - Desktop Full HD]
- [Chrome - iPad Air]
- [Chrome - Android Phone]
```

Each test appears once per resolution, allowing you to see if failures are resolution-specific.

### Allure Report
After running tests:
```powershell
npm run allure:report
npm run allure:open
```

View separate test instances for each resolution combination.

## Best Practices

1. **CI/CD Pipeline**: Use `minimal` for speed, `critical` for nightly builds
2. **Local Development**: Use `minimal` or `critical`
3. **Release Testing**: Use `full` for comprehensive coverage
4. **Debugging**: Use `minimal` to isolate issues, then run `critical` to verify across devices

## Adding Custom Resolutions

Edit `config/test-config.js` to add new device profiles:

```javascript
DEVICES: {
  // Add custom device
  MY_DEVICE: { name: 'My Custom Device', width: 1600, height: 900 },
  // ... existing devices
}

RESOLUTION_SETS: {
  custom: [
    TEST_CONFIG.DEVICES.MY_DEVICE,
    TEST_CONFIG.DEVICES.DESKTOP_HD
  ]
}
```

Then run:
```powershell
RESOLUTION_SET=custom npm test
```

## Troubleshooting

### Tests timeout on slow connections
- Increase timeouts in `config/test-config.js`
- Use `minimal` set to reduce overall time

### Memory issues with full resolution set
- Run `RESOLUTION_SET=critical` instead
- Or run each resolution separately: `RESOLUTION_SET=desktop npm test`

### Resolution-specific failures
- Check if issue is viewport-dependent
- Update CSS selectors or POM logic for that resolution
- Test locally with `--headed` flag to see the UI

## Performance Notes

- Parallel workers run up to 4 tests simultaneously per resolution
- `minimal` (1 res): ~20s / `critical` (4 res): ~40s / `full` (13 res): ~120s
- Actual time depends on network speed and machine specs
