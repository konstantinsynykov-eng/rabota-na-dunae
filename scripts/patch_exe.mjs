import fs from "fs";
import * as ResEdit from "/tmp/pe-patch/node_modules/resedit/dist/index.js";

const [exePath, icoPath] = process.argv.slice(2);
if (!exePath || !icoPath) {
  process.exit(0);
}

const exeData = fs.readFileSync(exePath);
const exe = ResEdit.NtExecutable.from(exeData, { ignoreCert: true });
const res = ResEdit.NtExecutableResource.from(exe);

const iconFile = ResEdit.Data.IconFile.from(fs.readFileSync(icoPath));
ResEdit.Resource.IconGroupEntry.replaceIconsForResource(
  res.entries,
  1,
  1033,
  iconFile.icons.map((item) => item.data)
);

const viList = ResEdit.Resource.VersionInfo.fromEntries(res.entries);
if (viList.length > 0) {
  const vi = viList[0];
  vi.setFileVersion(1, 0, 0, 0, 1033);
  vi.setProductVersion(1, 0, 0, 0, 1033);
  vi.setStringValues(
    { lang: 1033, codepage: 1200 },
    {
      CompanyName: "Константин & Antigravity",
      FileDescription: "Работа на Дунае — Универсальный справочник и библиотека экипажа",
      ProductName: "Работа на Дунае",
      InternalName: "RabotaNaDunae",
      OriginalFilename: "RabotaNaDunae.exe",
      LegalCopyright: "© Константин & Antigravity"
    }
  );
  vi.outputToResourceEntries(res.entries);
}

res.outputResource(exe);
const outBuf = Buffer.from(exe.generate());
fs.writeFileSync(exePath, outBuf);
console.log("Patched PE icon and Russian metadata on:", exePath);
