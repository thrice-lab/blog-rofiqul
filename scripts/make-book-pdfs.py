import os

OUT = os.path.join("public", "books")
os.makedirs(OUT, exist_ok=True)

def make_pdf(path, line1, line2):
    text = f"BT /F1 16 Tf 60 760 Td ({line1}) Tj 0 -28 Td /F1 11 Tf ({line2}) Tj ET"
    objs = []
    objs.append(b"<< /Type /Catalog /Pages 2 0 R >>")
    objs.append(b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>")
    objs.append(
        b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] "
        b"/Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>"
    )
    stream = text.encode("latin-1")
    objs.append(b"<< /Length " + str(len(stream)).encode() + b" >>\nstream\n" + stream + b"\nendstream")
    objs.append(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>")

    data = b"%PDF-1.4\n"
    offsets = []
    for i, body in enumerate(objs, start=1):
        offsets.append(len(data))
        data += str(i).encode() + b" 0 obj\n" + body + b"\nendobj\n"

    xref_pos = len(data)
    data += b"xref\n0 " + str(len(objs) + 1).encode() + b"\n"
    data += b"0000000000 65535 f \n"
    for off in offsets:
        data += ("%010d 00000 n \n" % off).encode()
    data += (
        b"trailer\n<< /Size " + str(len(objs) + 1).encode() + b" /Root 1 0 R >>\n"
        b"startxref\n" + str(xref_pos).encode() + b"\n%%EOF\n"
    )

    with open(path, "wb") as f:
        f.write(data)

files = {
    "aboitonik-onughotok.pdf": "Aboitonik Onughotok",
    "chintar-muktangone-quran.pdf": "Chintar Muktangone Quran",
    "srishtitei-srashta-baire-noy.pdf": "Srishtitei Srashta, Baire Noy",
    "achar-siddho-dharma-sampradayikota.pdf": "Achar Siddho Dharma, Sampradayikota",
    "musolman-hate-allah-nobi-rasul.pdf": "Musolman Der Hate Allah, Nobi-Rasul",
    "kormofol-jiboner-obyortho-bicharok.pdf": "Kormofol: Jiboner Obyortho Bicharok",
}

for name, title in files.items():
    make_pdf(
        os.path.join(OUT, name),
        title,
        "Placeholder file. Replace this PDF with the full book file.",
    )
    print("made", name)
