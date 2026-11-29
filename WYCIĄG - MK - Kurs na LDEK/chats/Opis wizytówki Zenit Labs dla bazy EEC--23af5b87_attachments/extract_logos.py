from PIL import Image
import numpy as np
import base64
import io

def extract_logo(input_path, output_path, target_width):
    """Open JPEG, detect navy-ish background, make transparent, keep gold."""
    img = Image.open(input_path).convert("RGB")
    
    # Resize proportionally first (for smaller file size)
    aspect = img.height / img.width
    img = img.resize((target_width, int(target_width * aspect)), Image.LANCZOS)
    
    arr = np.array(img)
    # Navy background is dark: low brightness AND blue-dominant
    r, g, b = arr[:,:,0], arr[:,:,1], arr[:,:,2]
    brightness = (r.astype(int) + g.astype(int) + b.astype(int)) / 3
    
    # Make alpha channel: gold pixels fully opaque, navy fully transparent, edges smooth
    # Gold has high R+G, low B. Navy has low overall brightness and high B-ratio.
    # Use brightness as threshold - gold is bright, navy is dark
    alpha = np.clip((brightness - 40) * 4, 0, 255).astype(np.uint8)
    
    # Create RGBA image
    rgba = np.dstack([r, g, b, alpha])
    out = Image.fromarray(rgba, mode="RGBA")
    out.save(output_path, "PNG", optimize=True)
    
    # Return base64
    with open(output_path, "rb") as f:
        b64 = base64.b64encode(f.read()).decode("ascii")
    print(f"{output_path}: {out.size}, base64 len: {len(b64)}")
    return b64

# Icon only - smaller target since it's square
icon_b64 = extract_logo(
    "/mnt/user-data/uploads/Obszar_roboczy_1_4x.png",
    "/home/claude/icon.png",
    target_width=500
)

# Full logo with wordmark - wider
full_b64 = extract_logo(
    "/mnt/user-data/uploads/LogoObszar_roboczy_4_4x.png",
    "/home/claude/logo_full.png",
    target_width=1400
)

# Save base64 versions for HTML embedding
with open("/home/claude/icon_b64.txt", "w") as f:
    f.write(icon_b64)
with open("/home/claude/full_b64.txt", "w") as f:
    f.write(full_b64)

print("Done")
