"""Build the illustrative exterior. Run from the repository root in Blender 4.3."""
import math
from pathlib import Path

import bpy

bpy.ops.wm.read_factory_settings(use_empty=True)
parts = {}


def material(name, rgb, metal=0.15):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    shader = mat.node_tree.nodes["Principled BSDF"]
    shader.inputs["Base Color"].default_value = (*rgb, 1)
    shader.inputs["Metallic"].default_value = metal
    shader.inputs["Roughness"].default_value = 0.42
    return mat


shell = material("Graphite", (.17, .20, .24), .45)
rim = material("Brushed edge", (.38, .44, .49), .6)
dark = material("Bezel", (.017, .023, .034))
key = material("Keys", (.055, .068, .084))
glass = material("Glass", (.009, .038, .074))
aqua = material("Signal", (.05, .74, .83))
blue = material("Ocean", (.03, .28, .48))


def box(part, xyz, size, mat, bevel=0):
    # Model dimensions in millimetres, export in metres.
    bpy.ops.mesh.primitive_cube_add(size=1, location=[n / 1000 for n in xyz])
    ob = bpy.context.object
    ob.dimensions = [n / 1000 for n in size]
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    ob.data.materials.append(mat)
    if bevel:
        mod = ob.modifiers.new("Soft edge", "BEVEL")
        mod.width = bevel / 1000
        mod.segments = 3
        bpy.ops.object.modifier_apply(modifier=mod.name)
    parts.setdefault(part, []).append(ob)
    return ob


box("case", (0, 0, -7), (330, 224, 13), shell, 5)
box("case", (0, 0, 0), (329, 223, 2), rim, .9)
box("case", (0, 0, 1), (327, 221, 1), shell, .4)
for x in [-115, 115]:
    box("case", (x, 103, 5), (39, 12, 10), dark, 3)
for x in range(-104, 105, 4):
    box("case", (x, 92, 1.6), (2, 3, .3), dark)
box("keyboard", (0, 32, 2), (301, 104, 2), dark, .9)
for row in range(6):
    widths = [1] * 15
    if row == 0:
        widths = [1.2, 1.2, 1.2, 6, 1.2, 1.2, 1, 1, 1]
    elif row in (1, 2, 3):
        widths = [1.5] + [1] * 12 + [1.5]
    x = -148.5
    for width in widths:
        span = 19.8 * width
        box("keyboard", (x + span / 2, -10 + row * 16.8, 4),
            (span - 2, 14.6, 3), key, 1.2)
        x += span
box("touchpad", (0, -63, 2), (109, 67, 1.8), dark, .8)
box("touchpad", (0, -63, 3), (106, 64, 1), shell, .4)
box("touchpad", (0, -88, 3.6), (94, .7, .2), rim)
box("display", (0, 106, 108), (330, 8, 207), dark, 3)
box("display", (0, 110, 108), (328, 2, 205), shell, .9)
box("display", (0, 101.5, 110), (310, 1.2, 174), glass, .5)
box("display", (0, 101, 204), (4, 1, 3), rim, .4)
# Abstract waves on the screen are illustrative artwork.
for row in range(13):
    for column in range(50):
        x = (column - 24.5) * 6
        z = 106 + 4 * row + 25 * math.sin(x / 50 + row / 6)
        strip = box("display", (x, 100.6, z), (5, .4, 1.8), aqua if row % 4 == 0 else blue)
        strip.rotation_euler.y = -.5 * math.cos(x / 50 + row / 6)

for name, objects in parts.items():
    bpy.ops.object.select_all(action="DESELECT")
    for item in objects:
        item.select_set(True)
    bpy.context.view_layer.objects.active = objects[0]
    bpy.ops.object.join()
    ob = bpy.context.object
    ob.name = name
    bpy.ops.object.origin_set(type="ORIGIN_CURSOR")
    if name == "display":
        ob.rotation_euler.x = -.19

bpy.ops.export_scene.gltf(filepath=str(Path("public/models/overview.glb").resolve()),
                          export_format="GLB", export_yup=True)
