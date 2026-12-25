"""Build both illustrative viewer scenes. Run from the repository root in Blender 4.3."""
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
        mod.segments = 1 if part == "keyboard" else 2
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
        if width < 3:
            box("keyboard", (x + span / 2 - 3, -7 + row * 16.8, 5.55), (3.2, 1.2, .1), rim)
        x += span
box("touchpad", (0, -63, 2), (109, 67, 1.8), dark, .8)
box("touchpad", (0, -63, 3), (106, 64, 1), shell, .4)
box("touchpad", (0, -88, 3.6), (94, .7, .2), rim)
box("display", (0, 106, 108), (330, 8, 207), dark, 3)
box("display", (0, 110, 108), (328, 2, 205), shell, .9)
box("display", (0, 101.5, 110), (310, 1.2, 174), glass, .5)
box("display", (0, 101, 204), (4, 1, 3), rim, .4)
# Raised feet, bottom vents and illuminated front indicator.
for x in (-128, 128):
    for y in (-82, 82):
        box("case", (x, y, -14), (35, 7, 2), dark, .8)
for x in range(-66, 67, 6):
    box("case", (x, 58, -13.55), (3, 40, .2), dark)
box("case", (121, -111.9, -6), (7, .4, 1), aqua)

# Continuous two-triangle strips replace hundreds of closed boxes.
for row in range(13):
    points, faces = [], []
    for i in range(51):
        x = (i - 25) * .006
        z = .080 + .005 * row + .034 * math.sin(x * 20 + row / 6)
        points.extend([(x, .1006, z), (x, .1006, z + .0018)])
        if i:
            j = 2 * i
            faces.append((j - 2, j, j + 1, j - 1))
    mesh = bpy.data.meshes.new("Wave")
    mesh.from_pydata(points, [], faces)
    mesh.materials.append(aqua if row % 4 == 0 else blue)
    wave = bpy.data.objects.new("Wave", mesh)
    bpy.context.collection.objects.link(wave)
    parts["display"].append(wave)


def export(filename):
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

    bpy.ops.export_scene.gltf(filepath=str((Path("public/models") / filename).resolve()),
                              export_format="GLB", export_yup=True, export_texcoords=False)


export("overview.glb")
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete()
parts.clear()

# Detached teaching samples in two rows. Spacing and scale serve legibility.
copper = material("Copper", (.84, .31, .10), .55)
gold = material("Contacts", (.95, .64, .18), .5)
pcb = material("PCB", (.018, .27, .19))
silver = material("Aluminium", (.59, .66, .69), .52)


def disc(part, x, y, z, radius, height, mat):
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=radius / 1000,
        depth=height / 1000, location=(x / 1000, y / 1000, z / 1000))
    ob = bpy.context.object
    ob.data.materials.append(mat)
    parts.setdefault(part, []).append(ob)


cpu = "study_cpu"
box(cpu, (-112, 54, 2), (68, 68, 4), pcb, 1)
box(cpu, (-112, 54, 6), (38, 30, 5), dark, 1)
box(cpu, (-112, 54, 9), (35, 27, 1.5), blue)
for x in range(-136, -85, 6):
    for y in (30, 78):
        box(cpu, (x, y, 4.5), (3, 4, 1), gold)

ram = "study_memory"
for y in (28, 79):
    box(ram, (0, y, 2), (96, 41, 3), pcb, 1)
    for x in (-34, -12, 12, 34):
        box(ram, (x, y + 3, 5), (17, 22, 4), dark, 1)
    for x in range(-44, 46, 3):
        if x != 4:
            box(ram, (x, y - 17, 3.7), (2, 6, .5), gold)

drive = "study_hdd"
box(drive, (114, 53, 3), (81, 111, 6), rim, 2)
box(drive, (114, 53, 6), (76, 105, 3), dark, 1)
disc(drive, 114, 67, 9, 35, 3, silver)
disc(drive, 114, 67, 11, 10, 3, shell)
disc(drive, 114, 67, 13, 5, 2, rim)
disc(drive, 136, 19, 10, 11, 6, copper)
arm = box(drive, (127, 37, 15), (7, 43, 3), silver, 1)
arm.rotation_euler.z = .46

fan = "study_fan"
disc(fan, -112, -60, 4, 45, 8, key)
disc(fan, -112, -60, 9, 41, 2, dark)
for i in range(26):
    a = i * math.tau / 26
    blade = box(fan, (-112 + 26 * math.cos(a), -60 + 26 * math.sin(a), 14),
                (26, 2, 9), rim)
    blade.rotation_euler.z = a + .43
disc(fan, -112, -60, 14, 16, 12, shell)
disc(fan, -112, -60, 21, 10, 2, dark)

sink = "study_heatsink"
box(sink, (0, -60, 3), (89, 64, 6), copper, 2)
for x in range(-40, 41, 4):
    box(sink, (x, -60, 15), (1.6, 61, 19), silver)

pipe = "study_heatpipe"
box(pipe, (92, -82, 4), (43, 39, 8), copper, 3)
for offset in (-6, 6):
    box(pipe, (92 + offset, -58, 11), (10, 59, 6), copper, 2)
    box(pipe, (121 + offset, -33 + offset, 11), (68, 10, 6), copper, 2)
box(pipe, (149, -33, 5), (18, 30, 6), rim, 2)
export("studies.glb")
