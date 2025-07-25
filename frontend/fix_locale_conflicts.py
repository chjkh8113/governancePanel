#!/usr/bin/env python3
"""
Script to fix merge conflicts in JSON locale files.
This addresses the recurring issue of invalid JSON syntax due to merge conflict markers.
"""

import re
import json
import sys

def fix_json_merge_conflicts(file_path):
    """
    Fix merge conflicts in JSON files by removing conflict markers
    and merging both versions intelligently.
    """
    print(f"Processing {file_path}...")
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
    except Exception as e:
        print(f"Error reading {file_path}: {e}")
        return False
    
    original_content = content
    
    # Pattern to match merge conflict blocks
    conflict_pattern = r'<<<<<<< HEAD\n(.*?)\n=======\n(.*?)\n>>>>>>> origin/main'
    
    def resolve_conflict(match):
        head_content = match.group(1).strip()
        main_content = match.group(2).strip()
        
        # If one side is empty, use the non-empty side
        if not head_content and main_content:
            return main_content
        elif head_content and not main_content:
            return head_content
        elif not head_content and not main_content:
            return ""
        
        # If both sides have content, try to merge intelligently
        # For JSON properties, prefer the more complete version
        if '"' in head_content and '"' in main_content:
            # Both are JSON properties, merge them
            lines_head = [line.strip() for line in head_content.split('\n') if line.strip()]
            lines_main = [line.strip() for line in main_content.split('\n') if line.strip()]
            
            # Combine unique lines from both sides
            all_lines = []
            seen_keys = set()
            
            for line in lines_head + lines_main:
                if ':' in line:
                    key = line.split(':')[0].strip()
                    if key not in seen_keys:
                        all_lines.append(line)
                        seen_keys.add(key)
                else:
                    if line not in all_lines:
                        all_lines.append(line)
            
            return '\n'.join(all_lines)
        
        # Default: prefer HEAD version
        return head_content
    
    # Fix all conflicts
    fixed_content = re.sub(conflict_pattern, resolve_conflict, content, flags=re.DOTALL)
    
    # Remove any remaining conflict markers
    fixed_content = re.sub(r'<<<<<<< HEAD\n', '', fixed_content)
    fixed_content = re.sub(r'=======\n', '', fixed_content)
    fixed_content = re.sub(r'>>>>>>> origin/main\n?', '', fixed_content)
    
    if fixed_content != original_content:
        print(f"Fixed merge conflicts in {file_path}")
        
        # Validate JSON syntax
        try:
            json.loads(fixed_content)
            print(f"✅ JSON syntax is valid after fixing conflicts")
        except json.JSONDecodeError as e:
            print(f"❌ JSON syntax error after fixing: {e}")
            print("Attempting manual fix...")
            
            # Try to fix common JSON issues
            fixed_content = fix_json_syntax(fixed_content)
            
            try:
                json.loads(fixed_content)
                print(f"✅ JSON syntax fixed successfully")
            except json.JSONDecodeError as e:
                print(f"❌ Could not fix JSON syntax: {e}")
                return False
        
        # Write the fixed content
        try:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(fixed_content)
            print(f"✅ Successfully wrote fixed content to {file_path}")
            return True
        except Exception as e:
            print(f"Error writing {file_path}: {e}")
            return False
    else:
        print(f"No merge conflicts found in {file_path}")
        
        # Still validate JSON
        try:
            json.loads(content)
            print(f"✅ JSON syntax is valid")
            return True
        except json.JSONDecodeError as e:
            print(f"❌ JSON syntax error: {e}")
            return False

def fix_json_syntax(content):
    """Fix common JSON syntax issues"""
    # Remove trailing commas before closing braces/brackets
    content = re.sub(r',(\s*[}\]])', r'\1', content)
    
    # Fix missing commas between properties (basic attempt)
    lines = content.split('\n')
    fixed_lines = []
    
    for i, line in enumerate(lines):
        stripped = line.strip()
        if (stripped.endswith('"') or stripped.endswith('}') or stripped.endswith(']')) and \
           i < len(lines) - 1:
            next_line = lines[i + 1].strip()
            if (next_line.startswith('"') or next_line.startswith('{')):
                if not stripped.endswith(',') and not stripped.endswith('{') and not stripped.endswith('['):
                    line += ','
        
        fixed_lines.append(line)
    
    return '\n'.join(fixed_lines)

if __name__ == "__main__":
    files_to_fix = [
        "src/locales/fa/common.json",
        "src/locales/en/common.json"
    ]
    
    success_count = 0
    for file_path in files_to_fix:
        if fix_json_merge_conflicts(file_path):
            success_count += 1
    
    print(f"\n✅ Successfully fixed {success_count}/{len(files_to_fix)} files")
    
    if success_count == len(files_to_fix):
        print("🎉 All locale files are now valid JSON!")
        sys.exit(0)
    else:
        print("❌ Some files still have issues")
        sys.exit(1)