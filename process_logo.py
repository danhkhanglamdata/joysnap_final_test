
import os
import sys

def process_logo(input_path, output_path):
    print(f"Processing {input_path} -> {output_path}")
    
    # Try using rembg
    try:
        from rembg import remove
        from PIL import Image
        import numpy as np
        
        print("Using rembg for background removal...")
        input_image = Image.open(input_path)
        
        # rembg expects a PIL image or bytes
        output_image = remove(input_image)
        
        # Save
        if output_image.mode != 'RGBA':
            output_image = output_image.convert('RGBA')
            
        output_image.save(output_path)
        print("Successfully removed background with rembg.")
        return True
        
    except ImportError as e:
        print(f"rembg or dependencies not found ({e}). Falling back to simple white removal...")
    except Exception as e:
        print(f"rembg failed ({e}). Falling back to simple white removal...")

    # Fallback: Simple white removal using Pillow
    try:
        from PIL import Image
        
        img = Image.open(input_path).convert("RGBA")
        datas = img.getdata()
        
        new_data = []
        for item in datas:
            # Change all white (also shades of whites) to transparent
            # Threshold: > 240
            if item[0] > 240 and item[1] > 240 and item[2] > 240:
                new_data.append((255, 255, 255, 0))
            else:
                new_data.append(item)
                
        img.putdata(new_data)
        img.save(output_path, "PNG")
        print("Saved using simple white removal.")
        return True
        
    except Exception as e:
        print(f"Fallback failed: {e}")
        return False

if __name__ == "__main__":
    if len(sys.argv) < 3:
        # Defaults for this specific task
        input_p = r"C:\joysnap-testapp\logo\logo joysnap.jpg"
        output_p = r"C:\joysnap-testapp\src\assets\logo_joysnap.png"
    else:
        input_p = sys.argv[1]
        output_p = sys.argv[2]
        
    if not os.path.exists(input_p):
        print(f"Error: Input file not found: {input_p}")
        sys.exit(1)
        
    process_logo(input_p, output_p)
