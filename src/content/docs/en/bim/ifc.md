---
title: IFC import and export
description: Review supported schemas and check IFC exchange limitations.
order: 2
status: experimental
version: 0.1.0
updated: 2026-12-09
keywords: [ifc import and export]
helpIds: [bim.ifc]
---

## Development source

The audited IFC reader handles IFC2X3, IFC4 and IFC4X3 STEP files. The physical object import pass uses IfcOpenShell when built with that component. The exporter writes IFC4X3_ADD2.

## Review the result

Check units, levels, geometry and assignments in the receiving application. Review loads, support conditions and member releases independently of the IFC transfer. See [BIM exchange](/bim) for the development scope.
