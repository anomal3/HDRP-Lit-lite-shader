#version 330 core

// Input vertex attributes (from vertex shader)
in vec2 FragCoord;

// Output fragment color
out vec4 FragColor;

// Uniforms (parameters that can be controlled from outside)
uniform float u_time;           // Time parameter for animation
uniform vec2 u_resolution;      // Screen resolution
uniform float u_rotation;       // Rotation angle in radians
uniform vec3 u_color1;          // First color
uniform vec3 u_color2;          // Second color
uniform int u_pattern;          // Pattern type (0=simple rotation, 1=rotating stripes, 2=rotating circles)

// Function to rotate UV coordinates
vec2 rotate(vec2 uv, float angle) {
    float s = sin(angle);
    float c = cos(angle);
    mat2 rot = mat2(c, -s, s, c);
    return rot * uv;
}

void main() {
    // Normalize coordinates to 0-1 range
    vec2 uv = FragCoord.xy / u_resolution.xy;
    
    // Center coordinates (-0.5 to 0.5)
    vec2 centered = uv - 0.5;
    
    // Apply rotation based on uniform parameter
    vec2 rotated = rotate(centered, u_rotation);
    
    vec3 color = vec3(0.0);
    
    // Different patterns based on u_pattern uniform
    if(u_pattern == 0) {
        // Simple color based on rotated coordinates
        color = mix(u_color1, u_color2, abs(rotated.x) + abs(rotated.y));
    }
    else if(u_pattern == 1) {
        // Rotating stripes pattern
        float stripe = sin(rotated.x * 20.0) * 0.5 + 0.5;
        color = mix(u_color1, u_color2, stripe);
    }
    else if(u_pattern == 2) {
        // Rotating circles pattern
        float radius = length(rotated);
        float circle = sin(radius * 30.0 - u_time * 2.0) * 0.5 + 0.5;
        color = mix(u_color1, u_color2, circle);
    }
    
    FragColor = vec4(color, 1.0);
}