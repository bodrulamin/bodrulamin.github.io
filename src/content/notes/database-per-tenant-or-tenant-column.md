---
title: "Database per tenant or a tenant column? Two products, two answers"
summary: "EduCSP gives every institution its own PostgreSQL database. Shongothon keeps every organisation in one schema. Both are right, for different reasons."
date: 2026-12-18
tags: [multi-tenancy, saas, postgresql, architecture]
draft: true
---

> **Draft for Bodrul to review.** Written from the architecture of the two
> products. Check every statement, rewrite it in your own voice, then set
> `draft: false` to publish it.

Most multi-tenancy advice starts with a recommendation. I'd rather start with
two products I work on that made opposite choices, and why both choices hold up.

## The two models

| | EduCSP | Shongothon |
|---|---|---|
| Tenant | An institution | An organisation |
| Storage | One PostgreSQL database per tenant | One shared schema |
| Isolation enforced by | The database boundary | Every query filtering by organisation |
| A user in two tenants | Does not happen | Normal: members belong to several organisations |

## Why EduCSP isolates by database

A school's data never needs to meet another school's data. Nobody is a member
of two institutions, and nobody needs a report across them. That makes the
database the cheapest possible isolation boundary: there is no tenant filter to
forget, because there is nothing else in the database to see.

Hibernate supports this directly. The API resolves which tenant a request
belongs to, and Hibernate picks that tenant's datasource. A simplified version
of the resolution order:

```java title="Simplified, for illustration"
String resolveTenant(Request request) {
    if (adminOverride.isPresent())   return adminOverride.get(); // provisioning
    if (request.hasVerifiedJwt())    return request.jwt().issuer();
    if (tenantHosts.matches(request)) return tenantHosts.slug(request);
    if (!request.isAuthenticated() && request.hasParam("tenant"))
        return request.param("tenant");
    return "platform";
}
```

The cost shows up in operations. Every new institution is a new database, and
every schema migration has to run on all of them.

## Why Shongothon shares a schema

Shongothon's tenants overlap. A person can be a member of several
organisations and switch between them inside the app. With a database per
organisation, that person would be split across databases, and switching would
mean switching connections.

So the token carries who the user is, and a request header carries which
organisation they're acting in. The price is discipline: every query has to be
scoped to that organisation, and the permission rules need careful review and
tests, because the database will not stop a mistake.

## What I'd ask before choosing

1. **Can one user belong to two tenants?** If yes, a shared schema is far simpler.
2. **Will anyone need data across tenants?** Reporting across databases is painful.
3. **How strict does isolation need to be?** A separate database is easier to explain to a customer and to audit.
4. **Who runs the migrations?** A database per tenant multiplies that work.

Neither model is the "scalable" one. Each one fits a different shape of
customer.
