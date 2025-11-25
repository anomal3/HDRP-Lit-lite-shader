# Rotating Shader

This project contains a GLSL shader that can be rotated through parameters. The shader demonstrates how to apply rotation transformations to UV coordinates using uniform parameters that can be controlled from outside the shader code.

## Files

- `rotating_shader.frag`: The fragment shader with rotation functionality
- `rotating_shader.vert`: The vertex shader that works with the fragment shader
- `shader_demo.html`: An HTML file that demonstrates the shader with interactive controls

## Features

- **Rotation Control**: The shader rotation can be controlled via the `u_rotation` uniform parameter
- **Multiple Patterns**: Three different visual patterns (simple gradient, rotating stripes, rotating circles)
- **Interactive Demo**: HTML page with sliders to control rotation in real-time
- **Auto-rotation**: Option to animate the rotation automatically

## Shader Parameters (Uniforms)

The fragment shader accepts the following parameters:

- `u_time`: Time parameter for animation effects
- `u_resolution`: Screen resolution (vec2)
- `u_rotation`: Rotation angle in radians (float)
- `u_color1`: First color for the pattern (vec3)
- `u_color2`: Second color for the pattern (vec3)
- `u_pattern`: Pattern type (0=simple gradient, 1=rotating stripes, 2=rotating circles)

## How to Use

1. Open `shader_demo.html` in a modern web browser
2. Use the rotation slider to control the shader rotation directly
3. Select different pattern types from the dropdown menu
4. Enable the "Auto-Rotate" checkbox to see animated rotation

## GLSL Rotation Function

The core rotation functionality is implemented in the `rotate()` function:

```glsl
vec2 rotate(vec2 uv, float angle) {
    float s = sin(angle);
    float c = cos(angle);
    mat2 rot = mat2(c, -s, s, c);
    return rot * uv;
}
```

This function applies a 2D rotation matrix to UV coordinates, allowing any pattern to be rotated by simply changing the angle parameter.


