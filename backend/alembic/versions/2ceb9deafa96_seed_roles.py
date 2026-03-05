"""seed roles

Revision ID: 2ceb9deafa96
Revises: 5de98db8bb6a
Create Date: 2026-03-03 14:07:17.685441

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '2ceb9deafa96'
down_revision: Union[str, Sequence[str], None] = '5de98db8bb6a'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade():
    op.execute(
        """
        INSERT INTO roles (name, is_deleted, created_at)
        VALUES
        ('OWNER', false, now()),
        ('SUPER_ADMIN', false, now()),
        ('ADMIN', false, now()),
        ('USER', false, now());
        """
    )

def downgrade():
    op.execute("DELETE FROM roles;")