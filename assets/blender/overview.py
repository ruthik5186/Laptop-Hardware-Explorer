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


shell = material("Graphite", (.078, .085, .096), .27)
rim = material("Brushed edge", (.38, .44, .49), .6)
dark = material("Bezel", (.017, .023, .034))
key = material("Keys", (.055, .068, .084))
glass = material("Glass", (.004, .008, .015))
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
def photo(name, filename):
    surface = material(name, (1, 1, 1), .04)
    tree = surface.node_tree
    image = tree.nodes.new("ShaderNodeTexImage")
    image.image = bpy.data.images.load(str(Path("assets/blender/textures", filename).resolve()))
    tree.links.new(image.outputs["Color"], tree.nodes["Principled BSDF"].inputs["Base Color"])
    return surface


def project_top(ob, surface, rectangle, dimensions):
    """Map a photo region only to the upward face, retaining physical sides."""
    left, top, right, bottom = rectangle
    width, height = dimensions
    mesh = ob.data
    mesh.materials.append(surface)
    for face in mesh.polygons:
        if face.normal.z < .99:
            continue
        face.material_index = 1
        for loop in face.loop_indices:
            x, y, _ = mesh.vertices[mesh.loops[loop].vertex_index].co
            u = x / ob.dimensions.x + .5
            v = y / ob.dimensions.y + .5
            mesh.uv_layers.active.data[loop].uv = (
                (left + u * (right - left)) / width,
                1 - (bottom - v * (bottom - top)) / height,
            )


legends = photo("Key legends", "keycaps.jpg")
# Photo coordinates in a 1000 px wide reference. Each cap has its own UVs.
rows = [
    [49, 102, 152, 202, 428, 479, 529, 578, 636],
    [48, 132, *range(172, 533, 40), 636],
    [46, *range(111, 552, 40), 636],
    [45, *range(99, 580, 40), 636],
    [44, *range(79, 560, 40), 636],
    [42, 84, 121, 161, 201, 241, 281, 301, 341, 381, 421, 461, 481, 521, 561, 601, 640],
]
for row, edges in enumerate(rows):
    z = [447, 407, 369, 329, 289, 233][row]
    for left, right in zip(edges, edges[1:]):
        if right - left < 30 or (row == 5 and left == 84):
            continue
        x = ((left + right) / 2 - 340) * .495
        cap = box("keyboard", (x, -10 + row * 16.8, 4),
                  ((right - left) * .495 - 1.7, 14.6, 3), key, .75)
        project_top(cap, legends, (left + 2, z - 17, right - 2, z + 17), (1000, 662))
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

# Reflective display glass and recessed fasteners.
glass.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = .14
for x in (-148, 148):
    for y in (-90, 0, 90):
        bpy.ops.mesh.primitive_cylinder_add(vertices=20, radius=.002, depth=.0006,
            location=(x / 1000, y / 1000, -.0136))
        bolt = bpy.context.object
        bolt.data.materials.append(dark)
        parts["case"].append(bolt)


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
                              export_format="GLB", export_yup=True, export_texcoords=True)


export("overview.glb")
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete()
parts.clear()

# Detached teaching samples in two rows. Spacing and scale serve legibility.
copper = material("Copper", (.8, .32, .14), .91)
gold = material("Contacts", (.95, .64, .18), .5)
pcb = material("PCB", (.018, .27, .19))
silver = material("Aluminium", (.62, .64, .68), .92)


def disc(part, x, y, z, radius, height, mat):
    bpy.ops.mesh.primitive_cylinder_add(vertices=10 if radius < 2 else 48, radius=radius / 1000,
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

# Package underside and surface-mounted passives.
for x in range(-142, -80, 5):
    for y in range(24, 85, 5):
        if abs(x + 112) > 13 or abs(y - 54) > 13:
            disc(cpu, x, y, -.6, 1.15, 1.2, rim)
for x in (-139, -85):
    for y in range(38, 71, 5):
        box(cpu, (x, y, 4.6), (5, 2.6, 1.2), rim)
        box(cpu, (x, y, 4.8), (3, 2.7, 1.4), key)
ram = "study_memory"
module = photo("DDR4 reference", "micron.jpg")
for y in (28, 79):
    board = box(ram, (0, y, 2), (96, 41.4, 1.8), pcb, .25)
    project_top(board, module, (46, 46, 754, 351), (800, 397))
    for left in (117, 236, 484, 602):
        chip = box(ram, ((left + 52 - 400) * .1355, y - .8, 3.8), (14, 15.5, 2), dark, .22)
        project_top(chip, module, (left, 148, left + 104, 262), (800, 397))
    for x in range(-45, 46, 2):
        box(ram, (x, y - 19, 1), (1.4, 3, .2), gold)

drive = "study_hdd"
box(drive, (114, 53, 3), (81, 111, 6), rim, 2)
box(drive, (114, 53, 6), (76, 105, 3), dark, 1)
platter = material("Polished platter", (.72, .74, .77), .97)
platter.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = .19
disc(drive, 114, 67, 9, 35, 3, platter)
for x in (78, 150):
    for y in (3, 53, 103):
        disc(drive, x, y, 8, 2.5, 1, silver)
        disc(drive, x, y, 8.6, 1, .4, dark)
for n in range(6):
    a = n * math.pi / 3
    disc(drive, 114 + 7 * math.cos(a), 67 + 7 * math.sin(a), 13, 1.2, 1, silver)
disc(drive, 136, 19, 17, 6, 3, shell)
disc(drive, 136, 19, 19, 3, 1, rim)
box(drive, (97, 11, 9), (29, 19, 3), pcb, 1)
for x in range(87, 109, 2):
    box(drive, (x, 8, 11), (1, 9, .4), gold)
disc(drive, 114, 67, 11, 10, 3, shell)
disc(drive, 114, 67, 13, 5, 2, rim)
disc(drive, 136, 19, 10, 11, 6, copper)
arm = box(drive, (122, 33, 15), (7, 43, 3), silver, 1)
arm.rotation_euler.z = .785
tip = box(drive, (103, 52, 14), (2, 15, 1), silver)
tip.rotation_euler.z = .785
disc(drive, 98, 57, 12, 1.8, 1, dark)

fan = "study_fan"
disc(fan, -112, -60, 4, 45, 8, key)
disc(fan, -112, -60, 9, 41, 2, dark)
for i in range(26):
    a = i * math.tau / 26
    blade = box(fan, (-112 + 26 * math.cos(a), -60 + 26 * math.sin(a), 14),
                (26, 1.5, 9), key)
    blade.rotation_euler.z = a + .43
disc(fan, -112, -60, 14, 16, 12, shell)
disc(fan, -112, -60, 21, 10, 2, dark)
for x, y in [(-149, -96), (-76, -95), (-149, -25)]:
    disc(fan, x, y, 4, 8, 7, key)
    disc(fan, x, y, 8, 3, 1, rim)
    disc(fan, x, y, 9, 2, 1, dark)
    tab = box(fan, ((x-112)/2, (y-60)/2, 3), (50, 11, 5), key)
    tab.rotation_euler.z = math.atan2(y+60, x+112)

sink = "study_heatsink"
box(sink, (0, -60, 3), (89, 64, 6), copper, 2)
for x in range(-40, 41, 4):
    box(sink, (x, -60, 15), (1.6, 61, 19), silver)

pipe = "study_heatpipe"
box(pipe, (92, -82, 4), (43, 39, 8), copper, 3)
for offset in (-5, 5):
    curve = bpy.data.curves.new("Bent copper", "CURVE")
    curve.dimensions = "3D"
    curve.bevel_depth = .004
    curve.bevel_resolution = 3
    curve.use_fill_caps = True
    spline = curve.splines.new("BEZIER")
    spline.bezier_points.add(3)
    coords = [(92+offset, -87), (92+offset, -54), (112, -33-offset), (154, -33-offset)]
    for point, (x, y) in zip(spline.bezier_points, coords):
        point.co = (x / 1000, y / 1000, .011)
        point.handle_left_type = point.handle_right_type = "AUTO"
    obj = bpy.data.objects.new("Copper bend", curve)
    bpy.context.collection.objects.link(obj)
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.convert(target="MESH")
    obj.data.materials.append(copper)
    parts[pipe].append(obj)
box(pipe, (149, -33, 5), (18, 30, 6), rim, 2)
export("studies.glb")
