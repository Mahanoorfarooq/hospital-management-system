import { Request, Response } from 'express'
import { upsertDepartmentSchema, upsertDoctorSchema } from '../validators/master'
import { HospitalDepartment } from '../models/Department'
import { HospitalDoctor } from '../models/Doctor'
import { HospitalAuditLog } from '../models/AuditLog'

export async function listDepartments(_req: Request, res: Response){
  const rows = await HospitalDepartment.find().sort({ name: 1 }).lean()
  res.json({ departments: rows })
}

export async function removeDoctor(req: Request, res: Response){
  const id = req.params.id
  const d = await HospitalDoctor.findByIdAndDelete(id)
  if (!d) return res.status(404).json({ error: 'Doctor not found' })
  res.json({ ok: true })
}

export async function createDepartment(req: Request, res: Response){
  const data = upsertDepartmentSchema.parse(req.body)
  const d = await HospitalDepartment.create(data)
  try {
    const actor = (req as any).user?.name || (req as any).user?.email || 'system'
    await HospitalAuditLog.create({
      actor,
      action: 'department_add',
      label: 'DEPARTMENT_ADD',
      method: req.method,
      path: req.originalUrl,
      at: new Date().toISOString(),
      detail: `Department ${d.name} (${d._id})`,
    })
  } catch {}
  res.status(201).json({ department: d })
}

export async function updateDepartment(req: Request, res: Response){
  const data = upsertDepartmentSchema.parse(req.body)
  const d = await HospitalDepartment.findByIdAndUpdate(req.params.id, data, { new: true })
  if (!d) return res.status(404).json({ error: 'Department not found' })
  try {
    const actor = (req as any).user?.name || (req as any).user?.email || 'system'
    await HospitalAuditLog.create({
      actor,
      action: 'department_edit',
      label: 'DEPARTMENT_EDIT',
      method: req.method,
      path: req.originalUrl,
      at: new Date().toISOString(),
      detail: `Department ${d.name} (${d._id})`,
    })
  } catch {}
  res.json({ department: d })
}

export async function listDoctors(_req: Request, res: Response){
  const rows = await HospitalDoctor.find().sort({ name: 1 }).lean()
  res.json({ doctors: rows })
}

export async function createDoctor(req: Request, res: Response){
  const data = upsertDoctorSchema.parse(req.body)
  const d = await HospitalDoctor.create(data)
  try {
    const actor = (req as any).user?.name || (req as any).user?.email || 'system'
    await HospitalAuditLog.create({
      actor,
      action: 'doctor_add',
      label: 'DOCTOR_ADD',
      method: req.method,
      path: req.originalUrl,
      at: new Date().toISOString(),
      detail: `Doctor ${d.name} (${d._id})`,
    })
  } catch {}
  res.status(201).json({ doctor: d })
}

export async function updateDoctor(req: Request, res: Response){
  const data = upsertDoctorSchema.parse(req.body)
  const d = await HospitalDoctor.findByIdAndUpdate(req.params.id, data, { new: true })
  if (!d) return res.status(404).json({ error: 'Doctor not found' })
  try {
    const actor = (req as any).user?.name || (req as any).user?.email || 'system'
    await HospitalAuditLog.create({
      actor,
      action: 'doctor_edit',
      label: 'DOCTOR_EDIT',
      method: req.method,
      path: req.originalUrl,
      at: new Date().toISOString(),
      detail: `Doctor ${d.name} (${d._id})`,
    })
  } catch {}
  res.json({ doctor: d })
}

export async function removeDepartment(req: Request, res: Response){
  const id = req.params.id
  const d = await HospitalDepartment.findByIdAndDelete(id)
  if (!d) return res.status(404).json({ error: 'Department not found' })
  try {
    const actor = (req as any).user?.name || (req as any).user?.email || 'system'
    await HospitalAuditLog.create({
      actor,
      action: 'department_delete',
      label: 'DEPARTMENT_DELETE',
      method: req.method,
      path: req.originalUrl,
      at: new Date().toISOString(),
      detail: `Department ${d.name} (${d._id})`,
    })
  } catch {}
  res.json({ ok: true })
}
