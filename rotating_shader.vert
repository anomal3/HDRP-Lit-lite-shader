#version 330 core

// Input vertex attributes
layout (location = 0) in vec3 a_position;
layout (location = 1) in vec2 a_texCoord;

// Output to fragment shader
out vec2 FragCoord;

// Matrix for transforming vertices
uniform mat4 u_model;
uniform mat4 u_view;
uniform mat4 u_projection;

void main() {
    // Transform vertex position
    gl_Position = u_projection * u_view * u_model * vec4(a_position, 1.0);
    
    // Pass texture coordinates to fragment shader
    FragCoord = a_texCoord;
}