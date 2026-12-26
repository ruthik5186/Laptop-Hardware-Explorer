"""Build both illustrative viewer scenes. Run from the repository root in Blender 4.3."""
import math
from pathlib import Path

import bpy

bpy.ops.wm.read_factory_settings(use_empty=True)
parts = {}


def material(name, rgb, metal=0.15, roughness=.42):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    shader = mat.node_tree.nodes["Principled BSDF"]
    shader.inputs["Base Color"].default_value = (*rgb, 1)
    shader.inputs["Metallic"].default_value = metal
    shader.inputs["Roughness"].default_value = roughness
    return mat


shell = material("Graphite", (.078, .085, .096), .12, .58)
rim = material("Brushed edge", (.38, .44, .49), .76, .32)
dark = material("Bezel", (.017, .023, .034), .04, .65)
key = material("Keys", (.055, .068, .084), .02, .54)
glass = material("Glass", (.004, .008, .015))
aqua = material("Signal", (.05, .74, .83))
blue = material("Ocean", (.04, .115, .14), .74, .17)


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


box("case", (0, 0, -7), (330, 230, 13), shell, 5)
box("case", (0, 0, 0), (329, 229, 2), rim, .9)
box("case", (0, 0, 1), (327, 227, 1), shell, .4)
for x in [-115, 115]:
    box("case", (x, 103, 5), (39, 12, 10), dark, 3)
for x in range(-104, 105, 4):
    box("case", (x, 92, 1.6), (2, 3, .3), dark)
box("keyboard", (0, 32, 2), (301, 104, 2), dark, .9)
def photo(name, filename):
    surface = material(name, (1, 1, 1), .04, .65)
    tree = surface.node_tree
    image = tree.nodes.new("ShaderNodeTexImage")
    image.image = bpy.data.images.load(str(Path("assets/blender/textures", filename).resolve()))
    tree.links.new(image.outputs["Color"], tree.nodes["Principled BSDF"].inputs["Base Color"])
    return surface


def project_top(ob, surface, rectangle=(0, 0, 1, 1), dimensions=(1, 1), underside=False):
    """Map a photo region to the chosen flat face, retaining physical sides."""
    left, top, right, bottom = rectangle
    width, height = dimensions
    mesh = ob.data
    mesh.materials.append(surface)
    for face in mesh.polygons:
        if face.normal.z * (-1 if underside else 1) < .99:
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
box("touchpad", (0, -64, 2), (95, 55, 1.8), dark, .8)
box("touchpad", (0, -64, 3), (92, 52.3, 1), shell, .4)
for x in (-23, 23):
    box("touchpad", (x, -98, 2.5), (45, 12, 1.7), key, .6)
# PSREF p.1, left edge from hinge towards palm rest.
ports = [(102, 7), (59, 16), (-9, 15), (-31, 14), (-55, 14), (-73, 10), (-93, 5)]
for y, width in ports:
    box("case", (-165, y, -6), (.5, width, 6), rim, .2)
    box("case", (-165.3, y, -6), (.3, width-1, 5), dark)
    if y in (-31, -55, -73):
        box("case", (-165.5, y, -6), (.2, width-3, 1.3), key)
box("case", (165, 93, -6), (.6, 7, 3), dark)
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
box("case", (121, -115, -6), (7, .4, 1), aqua)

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

# Build each part in local coordinates before fitting the service layout.
copper = material("Copper", (.93, .42, .21), .95, .26)
gold = material("Contacts", (.95, .64, .18), .5)
pcb = material("PCB", (.018, .27, .19))
silver = material("Aluminium", (.72, .74, .78), .91, .34)


def disc(part, x, y, z, radius, height, mat):
    bpy.ops.mesh.primitive_cylinder_add(vertices=10 if radius < 2 else 20 if radius < 4 else 48, radius=radius / 1000,
        depth=height / 1000, location=(x / 1000, y / 1000, z / 1000))
    ob = bpy.context.object
    ob.data.materials.append(mat)
    parts.setdefault(part, []).append(ob)
    return ob


def strips(part, name, paths, mat):
    """Sweep closed rectangular sections along a sequence of left/right banks."""
    vertices, faces = [], []
    for path in paths:
        base = len(vertices)
        for left, right, low, high in path:
            for (x, y), z in [(right, low), (left, low), (left, high), (right, high)]:
                vertices.append((x / 1000, y / 1000, z / 1000))
        last = len(vertices) - 4
        faces.extend([(base+3, base+2, base+1, base), (last, last+1, last+2, last+3)])
        for j in range(base, last, 4):
            for k in range(4):
                a, b = j+k, j+(k+1)%4
                faces.append((a, b, b+4, a+4))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], faces)
    mesh.materials.append(mat)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    parts[part].append(obj)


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
module = photo("Samsung reconstruction", "sodimm.jpg")
for y in (28, 79):
    substrate = box(ram, (0, y, 2), (96, 41.4, 1.8), pcb, .25)
    for x in (-37, -19, 19, 37):
        box(ram, (x, y+2, 3.8), (14, 15.5, 2), dark, .22)
    # One continuous label over the packages. Only the printed strip is raised.
    label = box(ram, (0, y, 5), (86, 16, .22), key)
    project_top(label, module, (44, 108, 796, 249), (840, 360))
    project_top(substrate, module)
    # Follow the artwork's split contact strip. The overlaid pads catch light
    # at grazing angles while the JPEG remains visible between the contacts.
    fingers = []
    for start, end, count in [(8, 387, 60), (401, 831, 68)]:
        pitch = (end-start)/count
        for i in range(count):
            x = (start+(i+.5)*pitch)*96/840-48
            fingers.append([((x-w, y+d), (x+w, y+d), 2.89, 2.98)
                            for d, w in [(-20.55, .17), (-20.42, .27), (-16.65, .27)]])
    strips(ram, "Edge plating", fingers, gold)

drive = "study_hdd"
box(drive, (114, 53, 3), (81, 111, 6), rim, 2)
controller = box(drive, (114, 64, -.7), (75, 77, 1.4), pcb, .45)
project_top(controller, photo("Illustrative controller", "disk-pcb.jpg"), underside=True)
for x in (81, 147):
    for y in (31, 97):
        disc(drive, x, y, -1.55, 2, .5, silver)
        disc(drive, x, y, -1.9, .9, .25, dark)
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
# Index recesses, spindle cap, pivot and flex ribbon for cutaway inspection.
disc(drive, 114, 67, 14.15, 3.9, .4, shell)
disc(drive, 114, 67, 14.45, 2.7, .25, silver)
disc(drive, 136, 19, 19.65, 2, .35, dark)
for i in range(6):
    a = i * math.pi / 3
    x, y = 114 + 7*math.cos(a), 67 + 7*math.sin(a)
    box(drive, (x, y, 13.55), (1.45, .32, .15), dark).rotation_euler.z = a+.32
for t in (-10, 0, 10):
    x, y = 122-t*.707, 33+t*.707
    disc(drive, x, y, 16.56, 2.15, .16, shell)
    disc(drive, x, y, 16.7, 1.72, .18, dark)
for offset in (0, 1.25, 2.5):
    ribbon = []
    for i in range(17):
        t = i/16
        x, y = 104+27*t, 13-5*math.sin(math.pi*t)+offset
        ribbon.append(((x, y+.46), (x, y-.46), 10.4, 11.2))
    strips(drive, "Flex conductor", [ribbon], copper)

# Keep the lid in the same selection group. Its materials mark the removable
# visual layer in the viewer. This is an educational cutaway only.
lid = material("Cover steel", (.57, .6, .63), .82, .36)
gasket = material("Cover gasket", (.016, .018, .02), .05, .72)
box(drive, (114, 53, 12.7), (81, 111, 14), gasket, .85)
# The renderer hides the entire cover, including this closed volume.
box(drive, (114, 53, 20.8), (80.8, 110.8, 2.2), lid, 1)
box(drive, (114, 53, 22), (77, 107, .3), lid)
decal = box(drive, (114, 53, 22.25), (60, 94, .18), gasket)
project_top(decal, photo("Cover decal", "drive.jpg"))
# Read the inscription along the long dimension after the quarter turn.
for uv in decal.data.uv_layers.active.data:
    uv.uv = (1 - uv.uv.y, uv.uv.x)
# Stamped ridges and captive screw heads sit beneath the 7 mm envelope.
for x in (82, 146):
    box(drive, (x, 53, 22.36), (1.1, 83, .42), lid)
for y in (4, 102):
    box(drive, (114, y, 22.36), (55, 1, .42), lid)
for x in (78, 150):
    for y in (3, 53, 103):
        disc(drive, x, y, 22.3, 2.35, .4, gasket)
        disc(drive, x, y, 22.6, 1.85, .5, lid)
        disc(drive, x, y, 22.9, 1.05, .15, gasket)

fan = "study_fan"
disc(fan, -112, -60, 4, 45, 8, key)
disc(fan, -112, -60, 9, 41, 2, dark)
# Swept vanes with a tapered trailing edge inside the original intake.
vanes = []
for i in range(36):
    path = []
    for step in range(5):
        t = step / 4
        angle = i*math.tau/36 + .06*t + .17*t*t
        r = 22.8 + 17*t
        x, y = -112+r*math.cos(angle), -60+r*math.sin(angle)
        width = .54-.24*t
        dx, dy = -width*math.sin(angle), width*math.cos(angle)
        path.append(((x+dx, y+dy), (x-dx, y-dy), 9.9, 15.6-1.3*t))
    vanes.append(path)
strips(fan, "Swept impeller", vanes, key)
disc(fan, -112, -60, 14, 23, 10, shell)
disc(fan, -112, -60, 19, 19, .5, key)
disc(fan, -112, -60, 19.5, 3, .6, dark)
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

# E41-55 service photo, rectified to the 330 x 230 mm footprint.
# Front edge at +Y. See the coordinate register in CREDITS.md.
from mathutils import Matrix

def place(group, source, target, scale, angle=0):
    def shift(point, sign):
        return Matrix.Translation(tuple(sign * n / 1000 for n in point))
    transform = (shift(target, 1) @ Matrix.Rotation(angle, 4, 'Z') @
                 Matrix.Diagonal((*scale, 1)) @ shift(source, -1))
    for item in parts[group]:
        item.data.transform(item.matrix_world.inverted() @ transform @ item.matrix_world)


bpy.context.view_layer.update()
place(cpu, (-112, 54, 0), (103, 0, 4), (.49, .42, .48))
place(ram, (0, 53, 0), (94, -62, 5), (.73, .73, .72))
# The source spans 81 × 111 × 25 including the controller and lid fasteners.
place(drive, (114, 53, 0), (-109, -70, 1.2), (69.85/81, 100/111, 7/25), math.pi / 2)
place(fan, (-112, -60, 0), (57.85, 57.49, 4), (.59, .59, .47))
place(sink, (0, -60, 0), (73, 102, 4), (.92, .19, .38))

# The visible black bay sheet is separate from the sealed metal drive lid.
film = material("Bay sheet", (.013, .012, .014), .08, .6)
box(drive, (-109, -70, 8.12), (99, 69, .15), film)
# Rectified portrait: rounded scroll at the cold-plate end of the duct.
# Intersect rays from the intake with the straight walls and circular shoulder.
cx, cy = 57.85, 57.49
vertices, faces = [], []
segments = 96
for i in range(segments):
    a = math.tau*i/segments
    dx, dy = math.cos(a), math.sin(a)
    reach = min(((110-cx) if dx > 0 else (cx-22))/max(abs(dx),1e-6),
                ((91-cy) if dy > 0 else (cy-19))/max(abs(dy),1e-6))
    if cx+dx*reach > 68 and cy+dy*reach < 61:
        px, py = cx-68, cy-61
        dot = px*dx+py*dy
        reach = math.sqrt(dot*dot+42**2-px*px-py*py)-dot
    for r, height in [(23, 10), (23, 11.6), (reach, 11.6), (reach, 3), (0, 3)]:
        vertices.append(((cx+dx*r)/1000, (cy+dy*r)/1000, height/1000))
    j, k = 5*i, 5*((i+1)%segments)
    for index in range(3):
        faces.append((j+index, j+index+1, k+index+1, k+index))
    faces.append((j+3, j+4, k+3))
shroud = bpy.data.meshes.new("Intake")
shroud.from_pydata(vertices, [], faces)
shroud.materials.append(dark)
intake = bpy.data.objects.new("Fan shroud", shroud)
bpy.context.collection.objects.link(intake)
parts[fan].append(intake)
# Raised duct stops, fasteners and pale identification strip beside the intake.
for x, y in [(29.55, 79.14), (28.33, 34.93)]:
    disc(fan, x, y, 11.8, 2.3, .8, rim)
    for angle in (0, math.pi/2):
        box(fan, (x, y, 12.25), (3, .48, .12), dark).rotation_euler.z = angle
box(fan, (94.37, 48.84, 11.9), (21, 10, .25), silver, .1)
for y in (56, 61):
    box(fan, (93, y, 12), (18, 3, 1.3), key, .5)
for x, y in [(77,34), (87,42), (95,71)]:
    disc(fan, x, y, 12, 3, .9, key)

pipe = "study_heatpipe"
box(pipe, (100, 0, 9.6), (54, 30, 1.5), copper, 2)
for x, y in [(69.1, -12.9), (131.9, -13.2), (101.3, 20.7)]:
    disc(pipe, x, y, 11, 2, 1, silver)
    box(pipe, (x, y, 11.55), (2, .4, .2), dark)
curve = bpy.data.curves.new("Bent copper", "CURVE")
curve.dimensions = "3D"
curve.bevel_depth = .004
curve.bevel_resolution = 3
curve.resolution_u = 7
curve.use_fill_caps = True
spline = curve.splines.new("BEZIER")
coords = [(78.3, -3.1), (111.2, -3.5), (124.8, .4), (134.8, 10.6),
          (138.6, 26.4), (138.9, 60), (136.7, 78.6), (128.9, 89.8),
          (116, 95.9), (99.8, 97.5), (58.8, 98.1), (25, 99)]
spline.bezier_points.add(len(coords)-1)
for point, (x, y) in zip(spline.bezier_points, coords):
    point.co = (x / 1000, y / 1000, .0135)
    point.handle_left_type = point.handle_right_type = "AUTO"
obj = bpy.data.objects.new("Copper bend", curve)
bpy.context.collection.objects.link(obj)
bpy.ops.object.select_all(action="DESELECT")
obj.select_set(True)
bpy.context.view_layer.objects.active = obj
bpy.ops.object.convert(target="MESH")
obj.data.transform(Matrix.Diagonal((1, 1, .45, 1)))
obj.location.z = .0066
obj.data.materials.append(copper)
parts[pipe].append(obj)

board = "study_board"
mask = material("Solder mask", (.018, .085, .18), .31)
box(board, (0, 0, -2), (330, 230, 5), shell, 2)
box(board, (-162, 0, 4), (4, 226, 9), key, 1)
# Leave the port mouths visible from the outer edge.
box(board, (162, 0, 1), (4, 226, 2), key, .5)
end = 111
for y, width in ports:
    start = y + width/2 + .4
    box(board, (162, (end+start)/2, 5), (4, end-start, 7), key, .3)
    end = y - width/2 - .4
box(board, (162, (end-111)/2, 5), (4, end+111, 7), key, .3)
for y in (-112, 112):
    box(board, (0, y, 4), (324, 4, 9), key, 1)
for x in (-151, -52, 6, 151):
    for y in (-107, 107):
        disc(board, x, y, 5, 3, 9, rim)
        disc(board, x, y, 9.6, 1.5, .3, dark)
# Use photographed regions as surface references, without copying a donor layout.
# Share one blue solder mask across the stepped outline, without repeating the artwork.
logic = photo("Blue laminate", "mainboard.jpg")
for x, y, w, h in [(83, 33, 146, 124), (83, -67, 146, 76), (-22, -67, 65, 76)]:
    rect = (55+x-w/2, 95-y-h/2, 55+x+w/2, 95-y+h/2)
    project_top(box(board, (x, y, 2), (w, h, 2), mask, .35), logic, rect, (211, 200))
# Ribbon tails and socket latches at the edge next to the pack.
for x, y, width in [(18, -23, 14), (28, -15, 17)]:
    box(board, (x, y, 5), (width, 29, .55), dark)
    for j in range(width):
        box(board, (x-width/2+j+.5, y, 5.32), (.32, 28, .1), rim)
    box(board, (x, y-14, 5.8), (width+2, 2, 1.35), silver)
for x, y in [(47, -94), (-46, -87), (67, 9), (139, 85)]:
    disc(board, x, y, 3.15, 3.2, .26, gold)
    disc(board, x, y, 3.32, 1.8, .14, dark)
for y in (-80, -43):
    box(board, (94, y, 4.5), (76, 5, 3), dark, .45)
    for x in (57, 131):
        box(board, (x, y+12, 5), (2, 15, 3), silver, .6)
# Raised controller bodies, exposed leads and decoupling capacitors.
ceramic = material("Ceramic", (.32, .22, .12), .08, .59)
for x, y in [(25,-60), (142,-48), (56, 2), (92, 9), (-8,-65), (20,-6)]:
    box(board, (x, y, 4), (11, 12, 1.8), dark, .4)
    disc(board, x-4, y+4, 5, .6, .1, rim)
    for i in range(-4, 5):
        for side in (-1, 1):
            box(board, (x+i, y+6*side, 3.7), (.44, 2, .6), silver)
    for i in range(-2, 3):
        box(board, (x+9, y+i*3, 3.6), (3, 1.3, 1), rim)
        box(board, (x+9, y+i*3, 3.8), (1.8, 1.32, .9), ceramic)
# Example power stages and flex cable socket beside the cooling path.
ferrite = material("Ferrite", (.085, .089, .09), .24, .68)
for y in (30, 42, 54, 66):
    box(board, (121, y, 5), (8, 8, 4), ferrite, .5)
    box(board, (129, y, 4), (5, 7, 2), dark, .35)
    for x in (114, 116):
        box(board, (x, y, 4), (2, 5, 2), rim)
        box(board, (x, y, 4.2), (2, 3, 2.1), ceramic)
box(board, (19, -44, 4), (23, 6, 2), rim, .4)
box(board, (19, -42, 5), (21, 2, 1), dark)
for x in range(10, 29):
    box(board, (x, -46, 5), (.45, 4, .4), gold)
# Metal returns, recessed inserts and stamped retention slots at the edge.
# The visible contact pitch is illustrative, not a connector pinout.
for y, width in ports:
    if y not in (-31, -55, -73):
        box(board, (154, y, 6), (19, width, 6), silver, .7)
        box(board, (163.6, y, 6), (.4, width-1, 4.5), dark)
        continue
    compact = y == -73
    h = 3.5 if compact else 6
    box(board, (150, y, 6), (11, width, h), silver, .45)
    box(board, (155.7, y, 6), (.5, width-.7, h-.6), dark)
    for sign in (-1, 1):
        box(board, (159.5, y, 6+sign*(h/2-.18)), (8.6, width, .36), silver, .12)
        box(board, (159.5, y+sign*(width/2-.2), 6), (8.6, .4, h-.72), silver, .12)
        box(board, (151, y+sign*(width/2+.5), 3.35), (3.8, 1.2, .4), rim)
        if not compact:
            box(board, (160, y+sign*3.2, 9.02), (2.2, 2.6, .08), dark)
            box(board, (159.55, y+sign*3.2, 9.09), (1.25, 2.2, .08), rim)
        else:
            # Rounded shoulders flank the smaller reversible insert.
            for side in (-1, 1):
                corner = box(board, (159.5, y+sign*4.3, 6+side*1.04), (8.6, .44, 1.23), silver)
                corner.rotation_euler.x = -side*sign*math.pi/4
    level = 6 if compact else 5.25
    thickness = .64 if compact else 1.25
    box(board, (159.6, y, level), (7.5, width-2.5, thickness), key, .2)
    count, pitch = (10, .62) if compact else (4, 2.6)
    for i in range(count):
        offset = (i-(count-1)/2)*pitch
        for side in ((-1, 1) if compact else (1,)):
            box(board, (160.25, y+offset, level+side*thickness/2),
                (5.5, .3 if compact else .82, .1), gold)
# Exposed leads and end stops in the magnified power and flex views.
for y in (30, 42, 54, 66):
    for sign in (-1, 1):
        box(board, (121, y+sign*4.15, 3.45), (5.7, .85, .7), rim)
        for i in range(4):
            box(board, (129+sign*2.72, y-2.4+i*1.6, 3.46), (.9, .77, .65), rim)
    disc(board, 130.4, y+2, 5.04, .46, .12, rim)
for x in (8.4, 29.6):
    box(board, (x, -43.4, 5.4), (1.5, 4.6, 1.4), ceramic, .22)
    box(board, (x, -46.2, 3.32), (2.15, 2.15, .48), silver)
for i in range(10, 29):
    box(board, (i, -47.65, 3.38), (.57, 1.55, .36), rim)
for x in (-101, -32):
    box(board, (x, 97, 5), (47, 19, 8), dark, 3)
    disc(board, x, 99, 9, 8, 1, rim)
    disc(board, x, 99, 10, 6, 1, key)

battery = "study_battery"
wrap = material("Pack film", (.021, .023, .027), .06, .48)
edge = material("Pack seam", (.008, .009, .012), .03, .71)
red = material("Insulation", (.34, .018, .011), .02, .54)
box(battery, (-72, 30, 4), (169, 111, 6), edge, 2)
box(battery, (-72, 30, 7.3), (166, 108, 2), wrap, .95)
# Folded film edges around a continuous pack, with one visible retaining tab.
for y in (-22, 82):
    box(battery, (-72, y, 8.36), (161, 1.2, .2), edge)
for x in (-151, 7):
    box(battery, (x, 30, 8.4), (4, 99, .28), key)
tag = box(battery, (-72, 27, 8.41), (149, 72, .2), edge)
project_top(tag, photo("Pack decal", "battery.jpg"))
box(battery, (-158, -9, 5), (5, 10, 2), edge)
disc(battery, -158, -9, 6.7, 2.3, 1.4, rim)
box(battery, (-158, -9, 7.45), (2.6, .55, .12), dark)
box(battery, (-158, -9, 7.45), (.55, 2.6, .12), dark)
# HMM Fig. 12 places the connector at the pack corner facing the board.
for i in range(7):
    box(battery, (13, -23+i*1.25, 5), (13, 1, 1), red if i<2 else dark)
box(battery, (19, -19.25, 5), (5, 13, 4), rim)
box(battery, (17, -19.25, 7), (3, 11, .8), key)

rtc = "study_rtc"
disc(rtc, -24, -94, 6, 11, 5, dark)
disc(rtc, -24, -94, 8.6, 9.7, .4, silver)
wifi = "study_wifi"
box(wifi, (-25, -44, 5), (30, 23, 1.5), pcb, .5)
box(wifi, (-25, -44, 6), (23, 17, 2), silver, .8)
for x in (-38, -33):
    box(wifi, (x, -67, 6), (1, 26, 1), key if x == -38 else rim)
# Raised details observed in the service portrait. Dimensions are visual estimates.
# Rolled cell rim, recessed face, polarity stamp and retaining spring.
disc(rtc, -24, -94, 8.88, 9.05, .17, rim)
disc(rtc, -24, -94, 9.01, 8.65, .14, silver)
for w, h in [(3, .32), (.32, 3)]:
    box(rtc, (-24, -94, 9.1), (w, h, .06), rim)
box(rtc, (-14, -94, 8.7), (5, 4, .5), silver, .2)
box(rtc, (-12, -94, 6.6), (1, 4, 4), rim, .2)

# Shield sticker and coax sockets with insulating inserts.
paper = material("Matte label", (.77, .74, .67), .02, .79)
box(wifi, (-25, -44, 7.12), (16, 15, .2), paper, .09)
for x in (-38, -33):
    disc(wifi, x, -53.6, 6.25, 1.35, .85, gold)
    disc(wifi, x, -53.6, 6.75, .94, .21, dark)
    disc(wifi, x, -53.6, 6.91, .35, .16, gold)
for i in range(13):
    box(wifi, (-10.4, -51+i*1.15, 5.82), (1.4, .58, .16), gold)

# Stamped pressure bar, mounting ears and cross recesses on the cold plate.
box(pipe, (100.5, -13, 10.7), (63, 4, .55), rim, .25)
box(pipe, (101.3, 12, 10.7), (4, 18, .55), rim, .25)
for x, y in [(69.1, -12.9), (131.9, -13.2), (101.3, 20.7)]:
    disc(pipe, x, y, 10.75, 3.2, .45, rim)
    box(pipe, (x, y, 11.55), (.4, 2, .2), dark)
# Insulating rail and contact teeth along the covered drive edge.
box(drive, (-60, -74, 8.36), (2, 56, .3), film)
teeth = material("Cover contacts", (.72, .47, .19), .68)
for i in range(5):
    box(drive, (-59.22, -92+i*1.8, 7.15), (.42, .8, .6), teeth)
# Revolve a section from the inside edge outward. Hidden backs sit
# inside the existing solid, leaving a continuous top and bevel.
def turned(part, x, y, profile, mat, segments=64):
    vertices, faces = [], []
    for radius, z in profile:
        for i in range(segments):
            a = math.tau*i/segments
            vertices.append(((x+radius*math.cos(a))/1000, (y+radius*math.sin(a))/1000, z/1000))
    for j in range(0, len(vertices)-segments, segments):
        for i in range(segments):
            a, b = j+i, j+(i+1)%segments
            faces.append((a, a+segments, b+segments, b))
    mesh = bpy.data.meshes.new("Rolled edge")
    mesh.from_pydata(vertices, [], faces)
    mesh.materials.append(mat)
    obj = bpy.data.objects.new("Rolled edge", mesh)
    bpy.context.collection.objects.link(obj)
    parts[part].append(obj)

# Moulded intake lip, hub tooling ridge and stamped bearing cap.
turned(fan, cx, cy, [(23,11.59), (23.24,11.9), (23.65,11.9), (24.1,11.58)], key, 96)
turned(fan, cx, cy, [(10.45,13.04), (10.65,13.27), (10.95,13.27), (11.2,13.04)], shell)
disc(fan, cx, cy, 13.34, 1.35, .13, rim)
disc(fan, cx, cy, 13.42, .58, .08, dark)
# Recessed latch seams on the duct stops.
for y in (56, 61):
    for x in (87, 99):
        box(fan, (x,y,12.67), (1.8,1.35,.11), dark)

# Rolled nickel cell rim and folded contact fingers on the retaining clip.
nickel = material("Nickel crimp", (.58,.56,.52), .88, .29)
turned(rtc, -24, -94, [(8.25,9.05), (8.48,9.21), (8.76,9.26), (9.27,9.11), (9.58,8.76)], nickel)
for y in (-95.25, -92.75):
    strips(rtc, "Spring", [[((x,y+.38), (x,y-.38), z, z+.18)
        for x,z in [(-18,9.03), (-16.6,9.44), (-14.5,9.49), (-12.5,8.88)]]], nickel)
box(rtc, (-12.5,-94,8.98), (1.4,3.25,.21), nickel)
export("studies.glb")
